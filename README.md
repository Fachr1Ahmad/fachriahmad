# Fachri Ahmad — Portfolio

My personal site and the CMS behind it, built for [Vercel](https://vercel.com). A Next.js rewrite of the earlier Rust version in `../ahmad-port`: same pages, same design, same admin.

## Features

**Public site:** home, about, projects (filterable by category and tech), blog, and a contact form.

**Admin CMS** at `/admin`:

- Create and edit projects, blog posts, experience, and skills, and move them up or down to set their order on the site.
- Write posts in Markdown with a live preview.
- Upload images straight to Vercel Blob and attach them to projects and posts.
- Read contact messages in an inbox and mark them as read. Each new message emails the admin after the response is sent.

**Security:**

- Markdown is rendered with `marked`, then sanitized with `sanitize-html`, so a post can't inject scripts, event handlers, `javascript:` links, or iframes.
- The contact form accepts five messages per hour per IP; sign-in locks an email and IP out after five failed attempts a minute. Counters live in Postgres, since serverless instances share no memory.
- Admin sessions are signed, HTTP-only cookies. `src/proxy.ts` refuses cross-site writes to `/api`, and admin pages send `robots: noindex`.

## Stack

| Layer | Tools |
|---|---|
| App | Next.js 16 (App Router), React 19, TypeScript |
| Data | Neon Postgres through Drizzle ORM, Vercel Blob for images |
| UI | Tailwind CSS 4, Framer Motion, lucide-react |
| Email | Resend |
| Tests | Vitest with PGlite, an in-process Postgres |

## How it's put together

The views in `src/views/` came over from the Inertia app unchanged apart from their imports. `src/lib/inertia.tsx` provides the parts of Inertia's API they use (`Link`, `router`, `useForm`, `Form`, `usePage`) on top of the Next.js router:

- A page in `src/app/` loads its data on the server and renders the view inside `<Page>`, which adds the shared props (signed-in admin, unread count).
- A form posts JSON to the Route Handler at `/api` + the same path, e.g. `PUT /admin/skills/3` → `src/app/api/admin/skills/[id]/route.ts`.
- The handler answers `{ redirect, status }`, or 422 with field errors. The client navigates or refreshes and shows `status` as a flash message.

## Running locally

Requires Node 24.

```sh
cp .env.example .env.local      # then fill in SESSION_SECRET
npm install
npm run db:local                # Postgres on port 5433, kept in .pglite/ (leave it running)
npm run db:migrate
npm run admin:create -- --email you@example.com
npm run dev
```

Open <http://localhost:3000>, then sign in at `/admin/login`.

To copy content from the Rust app instead of starting empty, run `npm run import:sqlite` against an empty database. It reads `../ahmad-port/storage/app/database.sqlite` and its uploaded images. Without `BLOB_READ_WRITE_TOKEN`, the images go to `public/dev-media/` for a local preview.

## Tests and checks

```sh
npm test                 # 60 tests: admin CRUD, sign-in, contact form, public pages, helpers
npm run types:check
npm run build
```

## Deploying

[`DEPLOY.md`](DEPLOY.md) walks through deploying to Vercel's free Hobby plan in Indonesian. No credit card is needed. Vercel runs `vercel-build`, which applies pending migrations before building.

## License

[MIT](LICENSE.md)
