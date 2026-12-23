import type { ImageMetadata } from 'astro';
import type { Localized } from './site';

/**
 * Selected Engineering Projects.
 *
 * Every visual and every action is optional: a card renders only what is set.
 * - media:     'image' (a real screenshot from src/assets), or a built-in diagram
 *              ('architecture' | 'extraction' | 'modules') that is based on verified functionality.
 * - links:     github, ci, demoVideo (external URL), caseStudy (internal page). Omit what does not exist.
 *
 * Do not add placeholder content, unverified features or metrics.
 */
export type ProjectMedia =
  | { type: 'image'; src: ImageMetadata; alt: Localized }
  | { type: 'architecture' }
  | { type: 'extraction' }
  | { type: 'modules' };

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
    id: 'daynest',
    name: 'DayNest',
    year: '2026',
    tagline: { en: 'Family organizer', ro: 'Organizator pentru familie' },
    summary: {
      en: 'Full-stack Laravel and React app for families: routines with per-member checklists, a Today dashboard in the family’s timezone, a shared calendar, meal planning and points-based rewards.',
      ro: 'Aplicație full-stack Laravel și React pentru familii: rutine cu liste zilnice pentru fiecare membru, panoul „Azi” calculat în fusul orar al familiei, calendar comun, planificarea meselor și recompense pe bază de puncte.',
    },
    highlights: [
      { en: 'Append-only points ledger enforced by PostgreSQL triggers', ro: 'Registru de puncte append-only, impus prin triggere PostgreSQL' },
      { en: 'Row locks and idempotency keys, tested with concurrent sessions', ro: 'Blocări pe rând și chei de idempotență, testate cu sesiuni concurente' },
      { en: '201 PHPUnit tests · dependency audits in CI', ro: '201 teste PHPUnit · audit al dependențelor în CI' },
    ],
    tech: ['Laravel 13', 'Inertia.js', 'React 19', 'TypeScript', 'PostgreSQL 18'],
    media: { type: 'modules' },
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
