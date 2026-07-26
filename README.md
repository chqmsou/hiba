# Hiba — Broken Hearts 💔

A cinematic, interactive love letter built with Next.js 16 (App Router),
TypeScript, Tailwind CSS, and Framer Motion. Opens like an old memory box: a
dark, romantic interface that asks ten unanswered questions and closes with
a broken heart becoming a healing one.

## Stack

- **Next.js 16** — App Router, dynamic `/journey/[step]` route
- **TypeScript** — strict mode
- **Tailwind CSS** — custom tokens for the archive's palette and motion
- **Framer Motion** — page transitions, ambient drift, heartbeat vignette
- **Web Audio API** — all sound (ambient drone, typing ticks, heartbeat,
  glitch bursts) is synthesized at runtime, so the project ships with zero
  binary audio files
- **lucide-react** — iconography

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

Ready to deploy directly to Vercel.

## Structure

```
app/                 routes: intro (/), journey/[step], summary, not-found
components/          UI + effects (grain, scanlines, VHS glitch, rain, fog,
                     dust, glow cursor, sound controls, progress, glitch text)
hooks/               useAnswers (localStorage), useTypewriter, useRandomGlitch
lib/                 questions.ts (the 10-entry archive), sound.ts (audio engine)
types/               shared TypeScript types
```

## Notes

- Answers are saved to `localStorage` as the visitor moves through the
  journey, so refreshing or returning to a step keeps their choice.
- Sound only starts after a first user interaction (browser autoplay
  policy) — the ambient bed fades in on the first click, tap, or keypress.
- Motion respects `prefers-reduced-motion`.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/schema.sql` — it creates the
   `responses` table and its row-level security policies (anyone can
   submit a completed journey; only signed-in users can read them back).
3. Copy `.env.example` to `.env.local` and fill in your project's
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   (Project Settings → API).
4. In Authentication → Users, manually add the one admin account you'll
   use to sign in at `/admin/login` — there is no public sign-up form
   by design.

## Admin dashboard

- `/admin/login` — email/password sign-in
- `/admin` — protected by middleware; lists every completed journey
  with a search box and a responsive table, newest first

Every completed journey is written once, automatically, at the end of
the summary screen — visitors never see or interact with Supabase
directly.
