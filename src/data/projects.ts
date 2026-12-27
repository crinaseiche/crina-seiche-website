import type { ImageMetadata } from 'astro';
import type { Localized } from './site';
import daynestPoster from '../assets/daynest-poster.jpg';

/**
 * Selected Engineering Projects.
 *
 * Every visual and every action is optional: a card renders only what is set.
 * - media:     'image' (a real screenshot from src/assets), 'video' (a poster that
 *              opens the self-hosted file from public/videos in a dialog), or a built-in diagram
 *              ('architecture' | 'extraction') that is based on verified functionality.
 * - links:     github, ci, demoVideo (external URL), caseStudy (internal page). Omit what does not exist.
 *
 * Do not add placeholder content, unverified features or metrics.
 */
export type ProjectMedia =
  | { type: 'image'; src: ImageMetadata; alt: Localized }
  | { type: 'video'; src: string; poster: ImageMetadata; duration: string; transcript: Localized[] }
  | { type: 'architecture' }
  | { type: 'extraction' };

export type ProjectLinks = {
  github?: string;
  ci?: string;
  demoVideo?: string;
  caseStudy?: string;
};

export type Project = {
  id: string;
  name: string;
  year: string;
  tagline: Localized;
  status?: Localized;
  summary: Localized;
  highlights: Localized[];
  tech: string[];
  media?: ProjectMedia;
  links?: ProjectLinks;
};

export const projects: Project[] = [
  {
    id: 'daynest',
    name: 'DayNest',
    year: '2026',
    tagline: { en: 'Family routine app', ro: 'Aplicație pentru rutina familiei' },
    status: { en: 'v2.0.0', ro: 'v2.0.0' },
    summary: {
      en: 'Full-stack Laravel and React app, in English and Romanian. Parents plan routines, calendar, meals and rewards; children follow their day on a linked tablet or phone, with picture cards or a checklist.',
      ro: 'Aplicație full-stack Laravel și React, în română și engleză. Părinții planifică rutinele, calendarul, mesele și recompensele, iar copiii își urmează ziua pe o tabletă sau un telefon asociat, cu imagini sau cu o listă de sarcini.',
    },
    highlights: [
      { en: 'Append-only points ledger enforced by PostgreSQL triggers', ro: 'Registru de puncte append-only, impus prin triggere PostgreSQL' },
      {
        en: 'Row locks and idempotency keys: concurrent approvals spend points once',
        ro: 'Blocări pe rând și idempotență: aprobările simultane consumă punctele o singură dată',
      },
      {
        en: 'Device pairing with single-use codes, no child passwords',
        ro: 'Dispozitive asociate prin coduri de unică folosință, fără parole pentru copii',
      },
      { en: '370 PHPUnit, 35 Vitest and 104 Playwright tests in CI', ro: '370 de teste PHPUnit, 35 Vitest și 104 Playwright în CI' },
    ],
    tech: ['Laravel 13', 'Inertia.js', 'React 19', 'TypeScript', 'PostgreSQL 18'],
    media: {
      type: 'video',
      src: '/videos/DayNest-demo-web-1080p.mp4',
      poster: daynestPoster,
      duration: '1:14',
      transcript: [
        { en: 'The video has music and app sounds, but no narration. Its on-screen captions are in English.', ro: 'Filmul are muzică și sunetele aplicației, fără narațiune. Textele de pe ecran sunt în engleză.' },
        { en: 'Picture mode, age 5: on a shared tablet, Ilinca picks her bird and marks one picture card as done. Her bird hops to the next star.', ro: 'Modul cu imagini, 5 ani: pe tableta comună, Ilinca își alege pasărea și bifează un cartonaș cu imagine. Pasărea sare la steaua următoare.' },
        { en: 'Reader mode, age 9: on his phone, Tudor finishes his morning checklist and earns stars. Each task also adds a twig to the shared family nest.', ro: 'Modul pentru cititori, 9 ani: pe telefonul lui, Tudor își termină lista de dimineață și primește stele. Fiecare sarcină adaugă și o crenguță la cuibul familiei.' },
        { en: 'Wishes: Tudor asks for a reward, a parent approves it on another phone, and thirty stars are spent exactly once.', ro: 'Dorințe: Tudor cere o recompensă, un părinte o aprobă de pe alt telefon, iar cele treizeci de stele se consumă o singură dată.' },
        { en: 'The parent’s Today page shows routines, calendar, meals and the nest, first in English, then in Romanian.', ro: 'Pagina „Azi” a părintelui arată rutinele, calendarul, mesele și cuibul, întâi în engleză, apoi în română.' },
        { en: 'Engineering: append-only PostgreSQL ledger, approvals processed exactly once, paired devices, and 370 PHPUnit, 35 Vitest and 104 Playwright tests.', ro: 'Partea tehnică: registru PostgreSQL append-only, aprobări procesate exact o dată, dispozitive asociate și 370 de teste PHPUnit, 35 Vitest și 104 Playwright.' },
        { en: 'Closing card: Crina Seiche, Senior Software Engineer. Built with Claude Code as an AI pair programmer.', ro: 'Final: Crina Seiche, Senior Software Engineer. Realizat cu Claude Code ca partener AI de programare.' },
      ],
    },
  },
  {
    id: 'charging-station-manager',
    name: 'Charging Station Manager',
    year: '2026',
    tagline: { en: 'EV-charging backend', ro: 'Backend pentru stații de încărcare' },
    summary: {
      en: 'Symfony backend for charging stations, sessions, payments and telemetry, designed for concurrency and partial failure.',
      ro: 'Backend Symfony pentru stații de încărcare, sesiuni, plăți și telemetrie, gândit să rămână consecvent la acces concurent și la căderi parțiale.',
    },
    highlights: [
      { en: 'Transactional outbox to RabbitMQ, idempotent consumers', ro: 'Transactional outbox către RabbitMQ, cu consumatori idempotenți' },
      { en: '665 PHPUnit tests · PHPStan level 8 in CI', ro: '665 de teste PHPUnit · PHPStan nivel 8 în CI' },
      {
        en: 'Report queries ~19–\u206032\u00a0ms, down from 148–\u2060174\u00a0ms, on 100,000 synthetic sessions',
        ro: 'Interogări de raportare în ~19–\u206032\u00a0ms, față de 148–\u2060174\u00a0ms, pe 100.000 de sesiuni sintetice',
      },
    ],
    tech: ['PHP 8.5', 'Symfony 7.4', 'MySQL 8.4', 'RabbitMQ', 'Redis', 'DynamoDB Local'],
    media: { type: 'architecture' },
    links: {
      github: 'https://github.com/crinaseiche/charging-station-manager',
      ci: 'https://github.com/crinaseiche/charging-station-manager/actions',
    },
  },
  {
    id: 'findora',
    name: 'Findora',
    year: '2026',
    tagline: { en: 'AI document intelligence', ro: 'Extragere de date cu AI' },
    status: { en: 'In development', ro: 'În dezvoltare' },
    summary: {
      en: 'Python service that turns unstructured text into validated, structured data with an LLM, behind a typed FastAPI API.',
      ro: 'Serviciu Python care extrage, cu ajutorul unui LLM, date structurate și validate din text liber, expus printr-un API FastAPI tipizat.',
    },
    highlights: [
      { en: 'LLM output validated against Pydantic schemas', ro: 'Răspunsurile LLM validate cu scheme Pydantic' },
      { en: 'Agent hooks guard against unapproved paid calls and secret exposure', ro: 'Hook-uri pentru agenți care blochează apelurile plătite neaprobate și expunerea secretelor' },
      { en: 'PostgreSQL with Alembic migrations, tested in CI', ro: 'PostgreSQL cu migrări Alembic, testat în CI' },
    ],
    tech: ['Python', 'FastAPI', 'Pydantic', 'LangChain', 'Gemini', 'PostgreSQL'],
    media: { type: 'extraction' },
    links: {
      github: 'https://github.com/crinaseiche/findora',
      ci: 'https://github.com/crinaseiche/findora/actions',
    },
  },
];
