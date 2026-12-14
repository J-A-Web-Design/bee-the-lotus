// The image editor at /keystatic. Each spot on the site has an upload and its alt text.
import { config, fields, singleton } from '@keystatic/core';
import { towns } from './src/data/site';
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
        edmonton: image('Edmonton page: photo'),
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
        towns: fields.object(Object.fromEntries(towns.map((town) => [slotKey(town), image(town)])), { label: 'Town photos' }),
      },
    }),
  },
});
