// The image editor at /keystatic. Each spot on the site has an upload and its alt text.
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

export default config({
  // On your computer changes save straight to the files. On the live site you sign in
  // through Keystatic Cloud, and each save is committed to the repository.
  storage: import.meta.env.DEV ? { kind: 'local' } : { kind: 'cloud' },
  cloud: { project: 'j-a-web-design/bee-the-lotus' },
  ui: { brand: { name: 'BeeTheLotus' } },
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
        cityPhotoAlt: fields.text({ label: 'City photo alt text' }),
        cityPhotoCredit: fields.text({ label: 'City photo credit', description: 'Fill in when the licence asks for it. It shows under the photo.' }),
      },
    }),
  },
  singletons: {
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
