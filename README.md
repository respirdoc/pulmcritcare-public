# PulmCritCare

Physician-built pulmonary and critical care teaching site by Matthew Tucker, DO.

Built by Matthew Tucker, DO, with Grok.

**Live site:** https://www.pulmcritcare.com

## Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Vite
- **Backend:** Supabase (Auth, PostgreSQL, Storage)
- **Hosting:** GitHub Pages (with optional custom domain)

## Features

- Calm layout, blue palette, and generous spacing
- Static clinical topic guides (Acid-Base, Airway Management, POCUS)
- Curated external resources
- Public blog / updates section
- Password-protected admin dashboard for multi-user post creation
- PDF/file attachments via Supabase Storage

## Quick Start (Local Development)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example env file and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Supabase Setup

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free-tier project.
2. Note your **Project URL** and **anon/public API key** from **Settings → API**.

### 2. Run the database schema

1. Open **SQL Editor** in the Supabase dashboard.
2. Paste and run the contents of [`supabase/schema.sql`](supabase/schema.sql).

This creates:
- `profiles`, `blog_posts`, `blog_attachments` tables
- Row Level Security policies
- `blog-attachments` storage bucket
- Auto-profile creation on user signup

### 3. Create admin users

In **Authentication → Users → Add user**, create accounts for each editor:

- Email: `breathe@pulmcritcare.com`
- Password: (secure password)
- Enable "Auto Confirm User"

Repeat for each authorized author. All authenticated users can create and manage posts.

### 4. Configure Storage (if bucket wasn't created)

If the storage bucket insert failed, create it manually:

1. **Storage → New bucket**
2. Name: `blog-attachments`
3. Public bucket: **Yes**

### 5. Add environment variables to GitHub (for production deploy)

In your GitHub repo, go to **Settings → Secrets and variables → Actions** and add:

| Secret | Value |
|--------|-------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |

## GitHub Pages Deployment

### Option A: GitHub Actions (recommended)

The included workflow (`.github/workflows/deploy.yml`) automatically builds and deploys on push to `main`.

**Setup:**
1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Source: **GitHub Actions**.
4. Add Supabase secrets (above).
5. For a **project page** (`username.github.io/pulmcritcare`), the build uses base path `/pulmcritcare/`.
6. For a **custom domain** at root (`www.pulmcritcare.com`), update `vite.config.ts` to use `base: '/'` and remove or adjust the `GITHUB_PAGES` conditional.

The `public/CNAME` file is included for `www.pulmcritcare.com`.

### Option B: Manual deploy with gh-pages

```bash
npm run deploy
```

## Admin Dashboard

| Route | Description |
|-------|-------------|
| `/admin/login` | Sign in with Supabase email/password |
| `/admin` | Post list (drafts + published) |
| `/admin/posts/new` | Create a new post |
| `/admin/posts/:id/edit` | Edit post and upload attachments |

Posts support Markdown content. Save a post first, then upload PDFs on the edit screen.

## Project Structure

```
src/
  components/     # UI components (Header, Hero, Cards, etc.)
  data/           # Static topic & resource content
  hooks/          # Auth context
  lib/            # Supabase client & blog API
  pages/          # Route pages + admin
  types/          # TypeScript types
supabase/
  schema.sql      # Database setup script
docs/
  site-audit.md   # Content & design research notes
```

## Design Notes

The visual design uses:
- Epilogue font family
- Blue primary palette (`#0098B8`)
- Soft lavender and cream backgrounds
- Rounded cards and a spacious layout

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SUPABASE_URL` | For blog/admin | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | For blog/admin | Supabase anonymous/public key |
| `GITHUB_PAGES` | Deploy only | Set to `true` for project-page base path |

## License

This project is released under the [MIT License](LICENSE).