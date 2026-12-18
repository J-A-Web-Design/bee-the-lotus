// The editor at /keystatic. Every page's words, the prices, the town pages and each photo are edited here.
import { collection, config, fields, singleton } from '@keystatic/core';
import { beforeAfterRooms, slotKey } from './src/data/imageSlots';

const image = (label: string) =>
  fields.object(
    {
      src: fields.image({ label: 'Image', directory: 'src/assets/uploads', publicPath: '/src/assets/uploads/' }),
      alt: fields.text({
        label: 'Alt text',
        description: 'Say what is in the picture, for people who cannot see it. For example: Clean kitchen counter and sink.',
        multiline: true,
      }),
    },
    { label },
  );

// Short helpers so each page below reads like its form
const text = (label: string, description?: string) => fields.text({ label, description });
const long = (label: string, description?: string) => fields.text({ label, description, multiline: true });
const list = (label: string, itemLabel: string) =>
  fields.array(fields.text({ label: itemLabel }), { label, itemLabel: (props) => props.value || itemLabel });
const money = (label: string) => fields.integer({ label, validation: { min: 0 } });
const LINKS = 'To make a link, write [the words](/page/), for example [see our services](/services/).';
const TOKENS = 'Prices and contact details fill in by themselves. Write {vacuumFee}, {standardFrom}, {deepFrom}, {moveFrom}, {phone} or {email} instead of typing them.';
const pageSeo = {
  title: text('Browser tab and search title', 'Keep it under about 60 characters.'),
  description: long('Search result description', 'Keep it under about 160 characters.'),
};
const questions = (label: string, description?: string) =>
  fields.array(
    fields.object({ question: text('Question'), answer: long('Answer', `${LINKS} ${TOKENS}`) }),
    { label, description, itemLabel: (props) => props.fields.question.value || 'New question' },
  );
const steps = fields.array(fields.object({ title: text('Title'), text: long('Text') }), {
  label: 'Steps (three, in order)',
  itemLabel: (props) => props.fields.title.value || 'Step',
  validation: { length: { min: 3, max: 3 } },
});
const servicePage = (label: string) =>
  fields.object(
    {
      name: text('Name'),
      card: text('Short line on the service cards'),
      title: text('Browser tab and search title'),
      description: long('Search result description'),
      eyebrow: text('Small line above the headline'),
      heading: text('Headline'),
      intro: long('Introduction'),
      summary: list('Three-line summary on the cards', 'Line'),
      included: long('Line above the task lists', LINKS),
      note: long('Note under the task lists', 'Leave empty for none.'),
      crossLink: long('Line linking to the other cleans', LINKS),
      living: list('Bedroom and living areas', 'Task'),
      kitchen: list('Kitchen areas', 'Task'),
      bath: list('Bathroom areas', 'Task'),
    },
    { label },
  );
const addOn = (label: string, withPrice = true) =>
  fields.object(
    {
      name: text('Name on the booking form'),
      note: text('Note on the booking form', 'For example: per kitchen.'),
      price: withPrice ? money('Price ($)') : fields.empty(),
      cardName: text('Name on the service pages'),
      unit: text('Shown after the price on the service pages', 'For example: each, per window, per load. Leave empty for none.'),
    },
    { label },
  );

export default config({
  // On your computer changes save straight to the files. On the live site you sign in
  // through Keystatic Cloud, and each save is committed to the repository.
  storage: import.meta.env.DEV ? { kind: 'local' } : { kind: 'cloud' },
  cloud: { project: 'j-a-web-design/bee-the-lotus' },
  ui: {
    brand: { name: 'BeeTheLotus' },
    navigation: {
      Pages: ['home', 'servicesPage', 'areasPage', 'about', 'contact', 'booking'],
      'Service pages': ['servicePages'],
      'Town pages': ['towns', 'townTemplate'],
      'On every page': ['shared', 'reviews', 'faqs'],
      'Prices and business': ['prices', 'settings'],
      'Privacy and terms': ['legal'],
      Photos: ['images'],
    },
  },
  collections: {
    towns: collection({
      label: 'Town pages',
      path: 'src/content/towns/*',
      slugField: 'name',
      format: { data: 'json' },
      columns: ['name', 'published'],
      schema: {
        name: fields.slug({ name: { label: 'Town name' }, slug: { label: 'Page address', description: 'For example st-albert gives /st-albert/.' } }),
        cityOption: fields.select({
          label: 'City choice on the booking form',
          options: ['Edmonton', 'Calgary', 'Surrounding area'].map((value) => ({ label: value, value })),
          defaultValue: 'Surrounding area',
        }),
        heading: fields.text({ label: 'Local heading', validation: { isRequired: true } }),
        intro: fields.text({ label: 'Opening line under the headline', description: 'Different for every town. Do not repeat the local text.', multiline: true, validation: { isRequired: true } }),
        text: fields.text({ label: 'Local text', multiline: true, validation: { isRequired: true } }),
        description: fields.text({ label: 'Search result description', description: 'Different for every town.', multiline: true, validation: { isRequired: true, length: { max: 160 } } }),
        nearby: fields.array(fields.relationship({ label: 'Town', collection: 'towns', validation: { isRequired: true } }), {
          label: 'Nearby towns (2 or 3, or 1 around Calgary)',
          itemLabel: (props) => props.value ?? 'Choose a town',
          validation: { length: { min: 1, max: 3 } },
        }),
        published: fields.checkbox({ label: 'Published', description: 'Tick only for towns you serve. Unticked towns have no page and no links.', defaultValue: false }),
        photo: fields.object(
          {
            src: fields.image({ label: 'Photo of real cleaning work (not a landmark)', directory: 'src/assets/uploads/towns', publicPath: '/src/assets/uploads/towns/' }),
            alt: fields.text({ label: 'Alt text', multiline: true }),
          },
          { label: 'Work photo beside the heading (optional)' },
        ),
        cityPhoto: fields.image({ label: 'City photo', description: 'Only your own photo, or one licensed for commercial use. No AI images.', directory: 'src/assets/uploads/towns', publicPath: '/src/assets/uploads/towns/' }),
        cityPhotoAlt: fields.text({ label: 'City photo alt text', description: 'Say what is in the picture for people who cannot see it. For example: Stone railway station with a Calgary sign on a sunny day.' }),
        cityPhotoCredit: fields.text({ label: 'City photo credit', description: 'Fill in when the licence asks for it. It shows under the photo.' }),
      },
    }),
  },
  singletons: {
    settings: singleton({
      label: 'Business details',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        name: text('Business name'),
        tagline: text('Tagline', 'Shows on the home page headline, the About page and the footer.'),
        phone: text('Phone', 'Write it like (780) 860-0158.'),
        email: text('Email'),
        instagramHandle: text('Instagram name'),
        instagramUrl: fields.url({ label: 'Instagram link' }),
        base: text('Where you are based', 'Shows in the footer.'),
        hours: text('Opening hours', 'Used in the footer and the hours question.'),
        closed: text('Closed days'),
        reviewsUrl: fields.url({ label: 'Link to your Google reviews' }),
        ehsUrl: fields.url({ label: 'Link to your Edmonton Home Services page' }),
      },
    }),
    home: singleton({
      label: 'Home page',
      path: 'src/content/home',
      format: { data: 'json' },
      schema: {
        ...pageSeo,
        eyebrow: text('Small line above the headline'),
        intro: long('Introduction under the headline'),
        rating: text('Google rating', 'For example 4.6.'),
        problemsHeading: text('Heading above the three problems'),
        problems: fields.array(fields.object({ title: text('Problem'), problem: long('What goes wrong'), solution: long('What we do', LINKS) }), {
          label: 'The three problems',
          itemLabel: (props) => props.fields.title.value || 'Problem',
          validation: { length: { min: 3, max: 3 } },
        }),
        servicesHeading: text('Heading above the service cards'),
        areasHeading: text('Heading above the towns'),
        areasText: long('Line above the towns', LINKS),
        areasButton: text('Button under the towns'),
        faqHeading: text('Heading above the questions'),
      },
    }),
    servicesPage: singleton({
      label: 'Services page',
      path: 'src/content/servicesPage',
      format: { data: 'json' },
      schema: {
        ...pageSeo,
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        intro: long('Introduction'),
        cardsHeading: text('Heading above the service cards'),
      },
    }),
    areasPage: singleton({
      label: 'Service Areas page',
      path: 'src/content/areasPage',
      format: { data: 'json' },
      schema: {
        ...pageSeo,
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        intro: long('Introduction'),
        townsHeading: text('Heading above the towns'),
        footer: long('Line under the towns', LINKS),
      },
    }),
    about: singleton({
      label: 'About page',
      path: 'src/content/about',
      format: { data: 'json' },
      schema: {
        ...pageSeo,
        eyebrow: text('Small line above the headline'),
        intro: long('Introduction', 'One or two lines on who Kendra is and where she is based. Leave empty to show none.'),
        whoHeading: text('Heading: who we clean for'),
        whoText: long('Who we clean for'),
        whoLinks: long('Line with links', LINKS),
        whyHeading: text('Heading: why book'),
        reasons: fields.array(fields.object({ title: text('Reason'), text: long('Explanation', TOKENS) }), {
          label: 'Reasons to book',
          itemLabel: (props) => props.fields.title.value || 'Reason',
        }),
        whyFooter: long('Line under the reasons', LINKS),
      },
    }),
    contact: singleton({
      label: 'Contact page',
      path: 'src/content/contact',
      format: { data: 'json' },
      schema: {
        ...pageSeo,
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        intro: long('Introduction'),
        formHeading: text('Heading above the form'),
        messageLabel: text('Label on the message box'),
        sendButton: text('Send button'),
        infoHeading: text('Heading above the contact details'),
        location: text('Location line'),
        hoursLines: list('Opening hours lines', 'Line'),
        questionsHeading: text('Heading above the questions'),
        successHeading: text('Headline after the form is sent'),
        successText: long('Text after the form is sent', TOKENS),
      },
    }),
    booking: singleton({
      label: 'Quote and booking page',
      path: 'src/content/booking',
      format: { data: 'json' },
      schema: {
        ...pageSeo,
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        intro: long('Introduction'),
      },
    }),
    servicePages: singleton({
      label: 'Standard, Deep and Move In/Out pages',
      path: 'src/content/servicePages',
      format: { data: 'json' },
      schema: {
        includedHeading: text('Heading: what is included'),
        addOnsHeading: text('Heading: add-ons'),
        questionsHelp: long('Line above the questions', LINKS),
        rooms: fields.object(
          { living: text('First list'), kitchen: text('Second list'), bath: text('Third list') },
          { label: 'Names of the three task lists' },
        ),
        other: fields.object(
          {
            house: fields.object({ name: text('Name'), card: text('Short line') }, { label: 'House Cleaning (on the Services page)' }),
            residential: fields.object({ name: text('Name'), card: text('Short line') }, { label: 'Residential Cleaning (on the Services page)' }),
            bathroom: fields.object({ name: text('Name'), card: text('Short line') }, { label: 'Bathroom Cleaning (on the Services page)' }),
          },
          { label: 'Other services listed on the Services page' },
        ),
        standard: servicePage('Standard Cleaning'),
        deep: servicePage('Deep Cleaning'),
        move: servicePage('Move In/Out'),
      },
    }),
    shared: singleton({
      label: 'Text on every page',
      path: 'src/content/shared',
      format: { data: 'json' },
      schema: {
        stepsHeading: text('Heading: how booking works'),
        steps,
        closingHeading: text('Yellow banner at the bottom: headline'),
        closingText: long('Yellow banner at the bottom: text'),
        meetHeading: text('Heading: meet the person behind BeeTheLotus'),
        meetText: long('Meet the person: her own words', 'Leave empty until she has written it. Empty shows nothing on the live site.'),
        priceFootnote: text('Note under the service prices', TOKENS),
        addOnsFootnote: text('Note under the add-ons'),
        vacuumText: long('The vacuum answer', TOKENS),
        notIncluded: long('What is not included'),
      },
    }),
    reviews: singleton({
      label: 'Google reviews',
      path: 'src/content/reviews',
      format: { data: 'json' },
      schema: {
        heading: text('Heading'),
        summary: text('Rating line', 'For example: 4.6 stars from 10 Google reviews.'),
        items: fields.array(fields.object({ quote: long('What the review says'), name: text('Name') }), {
          label: 'Reviews',
          description: 'Only real Google reviews. Never name a town.',
          itemLabel: (props) => props.fields.name.value || 'Review',
        }),
      },
    }),
    faqs: singleton({
      label: 'Questions and answers',
      path: 'src/content/faqs',
      format: { data: 'json' },
      schema: {
        home: questions('Home page questions'),
        service: questions('Service page questions', 'Shown on Standard, Deep and Move In/Out.'),
        contact: questions('Contact page questions', 'A question stays hidden on the live site while its answer still has [brackets].'),
        serviceHeading: text('Heading above the service page questions'),
      },
    }),
    townTemplate: singleton({
      label: 'Town page wording',
      path: 'src/content/townTemplate',
      format: { data: 'json' },
      schema: {
        title: text('Browser tab title', 'Write {town} where the town name goes.'),
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        photoLabel: text('Label for an empty work photo'),
        servicesHeading: text('Heading above the service cards'),
        recurringNote: long('Line about regular cleans', 'Write {standardRecurringFrom} for the recurring price.'),
        includedHeading: text('Heading: what is included'),
        notIncludedLabel: text('Start of the not included line'),
        fitsHeading: text('Heading: which clean fits your home'),
        fits: fields.array(fields.object({ need: text('When'), service: text('Clean') }), {
          label: 'Three cards (Standard, Deep, Move In/Out, in that order)',
          itemLabel: (props) => props.fields.need.value || 'Card',
          validation: { length: { min: 3, max: 3 } },
        }),
        nearbyHeading: text('Heading above nearby towns'),
        nearbyHeadingFar: text('Heading for Calgary and Airdrie'),
        nearbyLead: text('Start of the nearby towns line'),
        nearbyLinkText: text('Words that link to the Service Areas page'),
        questionsHeading: text('Heading above the questions'),
        questions: questions('Questions', 'Write {town} for the town name and {cityOption} for its choice on the booking form. ' + TOKENS),
      },
    }),
    prices: singleton({
      label: 'Prices',
      path: 'src/content/prices',
      format: { data: 'json' },
      schema: {
        vacuumFee: money('Vacuum charge ($)'),
        gstPercent: fields.integer({ label: 'GST (%)', validation: { min: 0, max: 30 } }),
        sizes: fields.array(
          fields.object({
            label: text('Home size'),
            standardOnce: money('Standard, one time ($)'),
            standardRecurring: money('Standard, recurring ($)'),
            deep: money('Deep ($)'),
            move: money('Move In/Out ($)'),
          }),
          {
            label: 'Prices by home size (smallest first)',
            description: 'The last size is the custom quote: leave its prices empty. The first row sets the "From" prices on the site.',
            itemLabel: (props) => props.fields.label.value || 'Size',
          },
        ),
        baths: fields.object(
          {
            half: fields.object({ name: text('Name'), note: text('Note'), price: money('Price ($)') }, { label: 'Half bath' }),
            full: fields.object({ name: text('Name'), note: text('Note'), price: money('Price ($)') }, { label: 'Full bath' }),
            ensuite: fields.object({ name: text('Name'), note: text('Note'), price: money('Price ($)') }, { label: 'Ensuite bath' }),
          },
          { label: 'Bathrooms only' },
        ),
        windowTiers: fields.array(fields.object({ label: text('Label'), price: money('Price ($)') }), {
          label: 'Window cleaning sizes',
          description: 'The first one is "None" at $0.',
          itemLabel: (props) => props.fields.label.value || 'Size',
        }),
        addOns: fields.object(
          {
            basement: addOn('Basement area'),
            kitchen: addOn('Extra kitchen'),
            cabinets: addOn('Inside cabinets'),
            fridge: addOn('Inside fridge'),
            oven: addOn('Inside oven'),
            windows: addOn('Windows and tracks (priced by the window sizes above)', false),
            blinds: addOn('Blinds'),
            dishwasher: addOn('Load dishwasher'),
            sheets: addOn('Change bed sheets'),
            laundry: addOn('Laundry'),
            pets: addOn('Pets in home'),
          },
          { label: 'Add-ons' },
        ),
        exclusions: list('Not included in any clean', 'Item'),
      },
    }),
    legal: singleton({
      label: 'Privacy policy and terms',
      path: 'src/content/legal',
      format: { data: 'json' },
      schema: {
        privacy: fields.object(
          {
            heading: text('Title'),
            intro: long('Line under the title'),
            sections: fields.array(fields.object({ heading: text('Heading'), text: long('Text', TOKENS) }), { label: 'Sections', itemLabel: (props) => props.fields.heading.value || 'Section' }),
          },
          { label: 'Privacy policy' },
        ),
        terms: fields.object(
          {
            heading: text('Title'),
            intro: long('Line under the title'),
            sections: fields.array(fields.object({ heading: text('Heading'), text: long('Text', TOKENS) }), { label: 'Sections', itemLabel: (props) => props.fields.heading.value || 'Section' }),
          },
          { label: 'Terms of service' },
        ),
      },
    }),
    images: singleton({
      label: 'Website images',
      path: 'src/content/images',
      format: { data: 'json' },
      schema: {
        logo: image('Logo'),
        hero: image('Home: large photo at the top'),
        closing: image('Closing banner: photo of Kendra at work'),
        meet: image('Home and About: photo of Kendra or her team'),
        services: image('Services page: photo'),
        standard: image('Standard Cleaning page: photo'),
        deep: image('Deep Cleaning page: photo'),
        move: image('Move In/Out page: photo'),
        aboutTeam: image('About page: the team'),
        aboutSupplies: image('About page: supplies'),
        aboutRoom: image('About page: a finished room'),
        beforeAfter: fields.object(
          Object.fromEntries(
            beforeAfterRooms.flatMap((room) => [
              [slotKey(`${room} before`), image(`${room}: before`)],
              [slotKey(`${room} after`), image(`${room}: after`)],
            ]),
          ),
          { label: 'Before and after photos' },
        ),
      },
    }),
  },
});
