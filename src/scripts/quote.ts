// The quote and booking page. Pricing, the quote reference and what gets sent all match
// the old booking site, so existing Stripe and email records still line up.
import {
  ADDONS, BATHS, CURRENCY, GST_RATE, LOCALE, MAX_QUANTITY, MAX_TIP, PRICES,
  SERVICE_NAMES, SIZES, STRIPE_LINK, VACUUM_FEE, WEB3FORMS_KEY, WINDOW_TIERS,
} from '../data/quote';

const format = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY, minimumFractionDigits: 2 });
const money = (amount: number) => format.format(amount);
const cents = (amount: number) => Math.round(amount * 100);
const round = (amount: number) => cents(amount) / 100;

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const field = (id: string) => $<HTMLInputElement>(id).value.trim();
const radio = (name: string) => document.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? '';
const checked = (id: string) => $<HTMLInputElement>(id).checked;
const countEl = (id: string) => document.querySelector<HTMLOutputElement>(`[data-count="${id}"]`)!;
const count = (id: string) => Number(countEl(id).textContent) || 0;
const toggled = (id: string) => document.querySelector<HTMLInputElement>(`[data-toggle="${id}"]`)!.checked;
const windowTier = () => Number($<HTMLSelectElement>('windowTier').value);
const emailOk = () => /^\S+@\S+\.\S+$/.test(field('email'));

interface Line { label: string; amount: number }

function calculate() {
  const bath = checked('bathOnly');
  const service = bath ? 'bath' : radio('service');
  const recurring = radio('freq') === 'recurring';
  const size = Number($<HTMLSelectElement>('size').value);
  const custom = !bath && size >= PRICES.standardOnce.length;
  const lines: Line[] = [];
  const quote = { bath, service, recurring, size, custom, lines, empty: false, subtotal: 0, gst: 0, total: 0, tip: 0, payTotal: 0 };
  if (custom) return quote;

  if (bath) {
    for (const b of BATHS) {
      const n = count(b.id);
      if (n > 0) lines.push({ label: `${n} × ${b.name.toLowerCase()}`, amount: n * b.price });
    }
    quote.empty = lines.length === 0;
  } else {
    const table = service === 'standard' ? (recurring ? PRICES.standardRecurring : PRICES.standardOnce) : PRICES[service as 'deep' | 'move'];
    const title = SERVICE_NAMES[service] + (service === 'standard' ? (recurring ? ' (recurring)' : ' (one time)') : '');
    lines.push({ label: `${title}, ${SIZES[size].toLowerCase()}`, amount: table[size] });
    for (const a of ADDONS) {
      if (a.type === 'qty' && count(a.id) > 0) lines.push({ label: `${count(a.id)} × ${a.name.toLowerCase()}`, amount: count(a.id) * a.price });
      if (a.type === 'toggle' && toggled(a.id)) lines.push({ label: a.name, amount: a.price });
      if (a.type === 'tiers' && windowTier() > 0) {
        const tier = WINDOW_TIERS[windowTier()];
        lines.push({ label: `${a.name}, ${tier.label}`, amount: tier.price });
      }
    }
    if (radio('vac') !== 'own') lines.push({ label: 'Vacuum charge (we bring ours)', amount: VACUUM_FEE });
  }

  quote.subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  quote.gst = round(quote.subtotal * GST_RATE);
  quote.total = round(quote.subtotal + quote.gst);
  const choice = radio('tip');
  const tip = choice === 'custom' ? parseFloat(field('tipCustom')) || 0 : (quote.subtotal * (parseFloat(choice) || 0)) / 100;
  quote.tip = Math.max(0, round(Math.min(tip, MAX_TIP)));
  quote.payTotal = round(quote.total + quote.tip);
  return quote;
}

type Quote = ReturnType<typeof calculate>;

/** Short code stored on the Stripe payment so it can be matched to the quote */
function reference(q: Quote) {
  const parts = ['BTL'];
  if (q.bath) {
    parts.push('bath');
    for (const b of BATHS) if (count(b.id)) parts.push(b.id + count(b.id));
  } else {
    parts.push(q.service === 'standard' ? (q.recurring ? 'stdrec' : 'std1') : q.service, `s${q.size}`);
    for (const a of ADDONS) {
      if (a.type === 'qty' && count(a.id)) parts.push(a.id + count(a.id));
      if (a.type === 'toggle' && toggled(a.id)) parts.push(a.id);
      if (a.type === 'tiers' && windowTier()) parts.push(`win${windowTier()}`);
    }
    if (radio('vac') === 'own') parts.push('ownvac');
  }
  if (q.tip) parts.push(`tip${cents(q.tip)}`);
  parts.push(`t${cents(q.payTotal)}`);
  return parts.join('_').slice(0, 200);
}

function summary(q: Quote) {
  const out = ['BeeTheLotus Residential Cleaning Services quote'];
  if (q.bath) out.push('Bathrooms only');
  else {
    const frequency = q.recurring ? ` (recurring, ${field('cadence').toLowerCase()})` : ' (one time)';
    out.push(SERVICE_NAMES[q.service] + (q.service === 'standard' ? frequency : ''));
    out.push(`Home size: ${SIZES[q.size]}`);
    out.push(radio('vac') === 'own' ? 'Vacuum: customer supplies one' : 'Vacuum: we bring ours');
  }
  if (q.custom) out.push('Custom quote requested.');
  else if (q.empty) out.push('No bathrooms selected yet.');
  else {
    for (const line of q.lines) out.push(`- ${line.label}: ${money(line.amount)}`);
    out.push(`Subtotal: ${money(q.subtotal)}`, `GST: ${money(q.gst)}`);
    if (q.tip) out.push(`Tip for cleaners: ${money(q.tip)}`);
    out.push(`${q.tip ? 'Total with tip' : 'Total'}: ${money(q.payTotal)}`, `Quote reference: ${reference(q)}`);
  }
  const who = [field('name'), field('phone'), field('email')].filter(Boolean).join(' / ');
  if (who) out.push(`Contact: ${who}`);
  if (field('address')) out.push(`Address: ${field('address')}, ${field('city')}`);
  if (field('notes')) out.push(`Notes: ${field('notes')}`);
  return out.join('\n');
}

const required = ['name', 'phone', 'email', 'address'];
const missingDetails = () => required.filter((id) => (id === 'email' ? !emailOk() : !field(id)));

/** Why payment is not possible yet, and which control to move to. Null when ready. */
function blocker(q: Quote): { message: string; focus?: () => HTMLElement } | null {
  if (q.custom) return { message: 'Custom quotes are confirmed with you before any payment.', focus: () => $('size') };
  if (q.empty) return { message: 'Choose at least one bathroom to continue.', focus: () => document.querySelector(`[data-step="${BATHS[0].id}"][data-dir="1"]`)! };
  const missing = missingDetails();
  if (missing.length) return { message: `Add your ${missing.join(', ')} in Your details to continue.`, focus: () => $(missing[0]) };
  if (!checked('ack')) return { message: 'Tick the agreement box to continue.', focus: () => $('ack') };
  if (!STRIPE_LINK || !WEB3FORMS_KEY) return { message: 'Online payment is not connected yet.' };
  return null;
}

function row(label: string, value: string, divider = false) {
  const item = document.createElement('li');
  item.className = `flex justify-between gap-4${divider ? ' border-t border-sand pt-2' : ''}`;
  for (const [text, style] of [[label, 'min-w-0'], [value, 'whitespace-nowrap tabular-nums']]) {
    const span = document.createElement('span');
    span.className = style;
    span.textContent = text;
    item.append(span);
  }
  return item;
}

function render() {
  const q = calculate();
  $('standardOptions').hidden = q.bath;
  $('bathrooms').hidden = !q.bath;
  $('vacuum').hidden = q.bath;
  $('addons').hidden = q.bath;
  $('frequency').hidden = q.service !== 'standard';
  $('cadenceWrap').hidden = !q.recurring;
  $('tipCustomWrap').hidden = radio('tip') !== 'custom';

  $('quoteTitle').textContent = SERVICE_NAMES[q.service];
  const rows: HTMLLIElement[] = [];
  if (q.custom) rows.push(row(SIZES[q.size], 'Custom'));
  else if (q.empty) rows.push(row('Add at least one bathroom to see your total.', ''));
  else {
    rows.push(...q.lines.map((line) => row(line.label, money(line.amount))));
    rows.push(row('Subtotal', money(q.subtotal), true), row(`GST (${Math.round(GST_RATE * 100)}%)`, money(q.gst)));
    if (q.tip) rows.push(row('Tip for your cleaners', money(q.tip)));
  }
  $('quoteLines').replaceChildren(...rows);

  const total = q.custom ? 'Custom' : money(q.payTotal);
  $('totalWrap').hidden = q.custom;
  $('customNote').hidden = !q.custom;
  $('totalLabel').textContent = q.tip ? 'Total with tip' : 'Total';
  // Only written when it changes, so screen readers are not told the same total twice
  if ($('total').textContent !== total) $('total').textContent = total;
  $('barTotal').textContent = total;

  const priced = !q.custom && !q.empty;
  $('reference').textContent = priced ? `Quote reference: ${reference(q)}` : '';
  const block = blocker(q);
  $('pay').textContent = priced ? `Agree & pay ${money(q.payTotal)}` : 'Agree & pay';
  $('pay').setAttribute('aria-disabled', String(Boolean(block)));
  $('payNote').textContent = block?.message ?? 'You will pay the full quoted amount on Stripe’s secure checkout, then choose your date and time.';
}

const say = (message: string) => ($('status').textContent = message);

/** Emails the quote to the business when the customer goes to pay. Once per quote and email. */
const sent = new Set<string>();
function sendDetails(q: Quote) {
  const key = `${reference(q)}|${field('email')}`;
  if (sent.has(key)) return;
  sent.add(key);
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `New quote: ${field('name')}, ${money(q.payTotal)} (clicked Agree & pay)`,
      from_name: 'BeeTheLotus quote page',
      name: field('name'),
      email: field('email'),
      phone: field('phone'),
      message: `${summary(q)}\n\nThis customer clicked Agree & pay. Confirm the payment in Stripe before booking.`,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (!data.success) throw new Error('not sent');
    })
    .catch(() => {
      sent.delete(key);
      say('We couldn’t send your details automatically. Please tap “Copy quote summary” and send it to us.');
    });
}

$('pay').addEventListener('click', () => {
  const q = calculate();
  const block = blocker(q);
  if (block) {
    say(block.message);
    const target = block.focus?.();
    target?.scrollIntoView({ block: 'center' });
    target?.focus({ preventScroll: true });
    return;
  }
  say('');
  sendDetails(q);
  const url = new URL(STRIPE_LINK);
  url.searchParams.set('prefilled_email', field('email'));
  url.searchParams.set('client_reference_id', reference(q));
  url.searchParams.set('prefilled_amount', String(cents(q.payTotal)));
  window.open(url, '_blank', 'noopener');
});

$('copy').addEventListener('click', async () => {
  const text = summary(calculate());
  const manual = $<HTMLTextAreaElement>('manualCopy');
  manual.hidden = true;
  try {
    await navigator.clipboard.writeText(text);
    say('Summary copied.');
  } catch {
    manual.value = text;
    manual.hidden = false;
    manual.focus();
    manual.select();
    // Older browsers can still copy the selected text. If not, it stays on screen to copy by hand.
    const copied = document.execCommand('copy');
    say(copied ? 'Summary copied.' : 'Select and copy the summary below.');
    if (copied) {
      manual.hidden = true;
      $('copy').focus();
    }
  }
});

const form = $<HTMLFormElement>('quoteForm');
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-step]');
  if (!button) return;
  const id = button.dataset.step!;
  countEl(id).textContent = String(Math.max(0, Math.min(MAX_QUANTITY, count(id) + Number(button.dataset.dir))));
  render();
});
form.addEventListener('input', render);
form.addEventListener('change', render);
// The browser can restore what was typed when someone comes back to the page
addEventListener('pageshow', render);
render();
