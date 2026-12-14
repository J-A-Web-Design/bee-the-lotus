// The Figma file has the questions but no answer copy. These answers restate facts
// found elsewhere in the design. [Bracketed] answers still need the client.
import { business, towns } from './site';

export const vacuum = 'We can bring a clean vacuum for $25, or you supply your own.';
export const notIncluded =
  'Chandeliers, fragile items, biohazards, infestation, paint removal, mold and mildew, exterior windows, heavy items, hard-to-reach areas and balconies.';

// Bracketed notes still waiting on the client show only while developing. Links, [like](/this/), stay.
const faq = (question: string, answer: string) => ({
  question,
  answer: import.meta.env.DEV ? answer : answer.replace(/\[[^\]]+\](?!\()\s*/g, '').trim(),
});

export const homeFaqs = [
  faq('How do I book?', 'Choose your service and home size online, pay securely, then pick the date and time that suit you.'),
  faq('How can I pay?', 'You pay online when you book, before you pick your date and time. [Payment methods she accepts]'),
  faq('How much does it cost?', 'It depends on your service, home size and extras. Choose them online and see your total before you pay. Prices are in CAD, before GST.'),
  faq('Which clean should I choose?', '[Standard cleaning](/standard-cleaning/) is regular upkeep, one-time or recurring. [Deep cleaning](/deep-cleaning/) is a detailed top to bottom reset. [Move in and move out cleaning](/move-out-cleaning/) gets an empty home ready for handover.'),
  faq('Do you bring a vacuum?', vacuum),
  faq('What is not included?', notIncluded),
  faq('Where do you clean?', `${new Intl.ListFormat('en-GB').format(towns)}.`),
  faq('What are your hours?', `${business.hours}. ${business.closed}.`),
];

// Asked on Contact. A question stays unpublished until the owner has answered it.
export const contactFaqs = [
  ['Can I cancel or reschedule?', '[Her policy] Cancellations are covered in our [terms of service](/terms/).'],
  ['Do I need to be home?', '[Her policy] You can also [ask us about access to your home](/contact/).'],
]
  .filter(([, answer]) => import.meta.env.DEV || !/\[[^\]]+\](?!\()/.test(answer))
  .map(([question, answer]) => ({ question, answer }));

export const serviceFaqs = [
  faq('Do you bring a vacuum?', vacuum),
  faq('When do I choose a date?', 'After you pay online. Pick the date and time that suit you.'),
  faq('What is not included?', notIncluded),
];
