// A plain summary of the site for AI tools, built from the same data as the pages
import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { business, towns } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const link = (name: string, path: string) => `- [${name}](${new URL(path, site).href})`;
  const text = [
    `# ${business.name}`,
    '',
    '> House cleaning in Edmonton and Calgary. Standard, deep and move in/out cleaning, with the price shown online before you pay.',
    '',
    `- Phone: ${business.phone}`,
    `- Email: ${business.email}`,
    `- Hours: ${business.hours}. ${business.closed}.`,
    `- Areas served: ${towns.join(', ')}`,
    '',
    '## Services',
    ...Object.values(services).map((service) => `${link(service.name, service.href)}: ${service.card}`),
    '',
    '## More',
    link('All services', '/services/'),
    link('Service areas', '/areas/'),
    link('Frequently asked questions', '/faq/'),
    link('About', '/about/'),
    link('Contact', '/contact/'),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
