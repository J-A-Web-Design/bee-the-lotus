// The questions and answers are edited in /keystatic under "Questions and answers".
// [Bracketed] answers still need the client: they show only while developing.
import { faqs, fill, hasDraft, hideDrafts } from './content';

const list = (items: { question: string; answer: string }[]) =>
  items.map(({ question, answer }) => ({ question: fill(question), answer: hideDrafts(fill(answer)) }));

export const homeFaqs = list(faqs.home);
export const serviceFaqs = list(faqs.service);
// Asked on Contact. A question stays unpublished until the owner has answered it.
export const contactFaqs = list(faqs.contact.filter(({ answer }) => import.meta.env.DEV || !hasDraft(answer)));
