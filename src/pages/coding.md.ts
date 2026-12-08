// Serves the whole translated course as one Markdown file, for agents to read.
import type { APIRoute } from 'astro';
import { readCourseMarkdown } from '../lib/course';

const credit = `> Tradução e adaptação para o português de "AI Software Factory: a free course from zero" (https://ai-software-factory.fullist.dev), de @0xCodila. Versão em português: https://hdoria.github.io/fabrica-de-software-ia\n\n`;

export const GET: APIRoute = () =>
  new Response(credit + readCourseMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
