# Mindtific Website

Mindtific is a parenting EdTech company. This repo contains the main marketing website (React SPA) and the WordPress blog theme.

## Architecture

Two co-existing apps deployed to Bluehost:

- **React SPA** at root (`/`) — built with Vite, deployed to FTP root (`/`, which maps to `public_html/website_b21ee937/`)
- **WordPress blog** at `/blog` — uses the custom `mindtific` theme in `wordpress-theme/mindtific/`
- `.htaccess` handles routing: existing files served directly, everything else falls back to `index.html` (React Router)
- WordPress has its own `.htaccess` inside `/blog`

## Tech Stack

### React Site (main)
- React 18 + TypeScript
- Vite 6 (build tool)
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- React Router v7 (client-side routing)
- Framer Motion (`motion` package) for animations
- Radix UI primitives for accessible components
- Lucide React for icons
- Recharts for data visualization
- Path alias: `@` → `./src`

### WordPress Theme (`wordpress-theme/mindtific/`)
- Custom PHP theme (no page builder dependencies)
- Plain CSS matching the React site's design tokens (no Tailwind)
- Google Fonts: Inter (400, 500, 700, 800) + Space Mono (400, 700)
- Vanilla JS for mobile menu toggle

## Design System

All design tokens are defined in `src/styles/theme.css` (React) and duplicated as CSS custom properties in both `wordpress-theme/mindtific/style.css` and `wordpress-theme/mindtific/assets/css/custom.css`.

### Colors
| Token | Value | Usage |
|---|---|---|
| `--navy` | `#152A6E` | Primary brand, navbar, buttons, footer bg |
| `--navy-light` | `#2E4A8E` | Hover states |
| `--coral` | `#E8846B` | Accent, CTAs, active indicators |
| `--coral-light` | `#F5D4CB` | Subtle coral backgrounds |
| `--sage-green` | `#7CB98B` | Secondary accent |
| `--sage-green-light` | `#E8F5E9` | Badges, category pills |
| `--warm-beige` | `#FDFBF7` | Page background |
| `--beige-dark` | `#F5F2EB` | Section backgrounds |
| `--text-primary` | `#2D3436` | Body text |
| `--text-secondary` | `#6B7280` | Muted text |
| `--text-tertiary` | `#9CA3AF` | Faint text, placeholders |

### Border Radii
- Cards: `20px` (`1.25rem`)
- Buttons: `16px` (`1rem`)
- Inputs: `12px` (`0.75rem`)
- Modals: `24px` (`1.5rem`)
- Pills/badges: `9999px`
- Blog post cards specifically use `30px`

### Shadows
- Card: `0 2px 8px rgba(0, 0, 0, 0.04)`
- Button: `0 4px 12px rgba(21, 42, 110, 0.2)`
- Nav: `0 2px 4px rgba(0, 0, 0, 0.04)`

### Responsive Breakpoints
- Mobile first (base: ~430px)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- Container max-width: `1440px`
- Container padding: `px-4` → `md:px-8` → `lg:px-16`

## Project Structure

```
├── src/
│   ├── main.tsx                    # Entry point
│   ├── app/
│   │   ├── App.tsx                 # Root component
│   │   ├── routes.tsx              # React Router config
│   │   ├── components/
│   │   │   ├── Navbar.tsx          # Fixed navigation bar
│   │   │   ├── Footer.tsx          # Site footer
│   │   │   ├── RootLayout.tsx      # Wraps all pages (nav + footer)
│   │   │   ├── ScrollProgress.tsx  # Scroll progress indicator
│   │   │   ├── home/              # Homepage section components
│   │   │   └── ui/                # Radix-based UI primitives (shadcn)
│   │   └── pages/
│   │       ├── HomePage.tsx
│   │       ├── OurApproachPage.tsx  # Merged methodology + philosophy
│   │       ├── HowItWorksPage.tsx   # Temporal journey through the product
│   │       ├── PhilosophyQuizPage.tsx # Interactive parenting style quiz
│   │       ├── AboutPage.tsx        # Founder story
│   │       ├── InsightsPage.tsx     # Blog listing with category filters
│   │       ├── PrivacyPolicyPage.tsx
│   │       ├── TermsOfServicePage.tsx
│   │       └── _archive/           # Old pages kept for reference
│   └── styles/
│       ├── index.css               # Global imports
│       ├── tailwind.css            # Tailwind v4 config
│       ├── theme.css               # Design tokens (CSS custom properties)
│       └── fonts.css               # Google Fonts imports
├── wordpress-theme/
│   └── mindtific/                  # Custom WP theme
│       ├── style.css               # Theme metadata + design tokens
│       ├── functions.php           # Theme setup, enqueues, helpers
│       ├── header.php              # Navbar (matches React Navbar.tsx)
│       ├── footer.php              # Footer (matches React Footer.tsx)
│       ├── index.php               # Blog listing (home)
│       ├── single.php              # Individual post
│       ├── archive.php             # Category/tag archives
│       ├── search.php              # Search results
│       ├── 404.php                 # Not found page
│       ├── page.php                # Static pages
│       ├── comments.php            # Comment template
│       ├── searchform.php          # Search form
│       ├── template-parts/
│       │   └── content.php         # Post card partial
│       └── assets/
│           ├── css/custom.css      # All component styles
│           ├── css/editor-style.css # Block editor styles
│           └── js/navigation.js    # Mobile menu JS
├── .htaccess                       # Apache rewrite rules for SPA + WP
├── dist/                           # Vite build output (deployed to FTP root /)
├── vite.config.ts
└── package.json
```

## Routes (React)

| Path | Page |
|---|---|
| `/` | HomePage |
| `/our-approach` | OurApproachPage (merged methodology + philosophy) |
| `/how-it-works` | HowItWorksPage |
| `/the-science` | TheSciencePage (algorithm explainability — consumer-facing, no secret sauce) |
| `/quiz` | PhilosophyQuizPage (primary conversion funnel) |
| `/about` | AboutPage (founder story) |
| `/insights` | InsightsPage (blog listing) |
| `/privacy-policy` | PrivacyPolicyPage |
| `/terms-of-service` | TermsOfServicePage |
| `/methodology` | Redirects to `/our-approach` |
| `/philosophy` | Redirects to `/our-approach` |
| `/manifesto` | Redirects to `/our-approach` |
| `/blog` | WordPress (external, not React Router) |

## Coding Rules

### General
- Use TypeScript for all React code; no `any` types
- Use functional components with hooks only — no class components
- Keep components small; extract helper functions and sub-components into their own files
- Use absolute imports via `@/` alias (e.g. `@/app/components/Navbar`)
- Prefer flexbox and CSS grid; avoid absolute positioning unless truly necessary

### Styling (React)
- Use Tailwind CSS utility classes exclusively in React components
- Reference design tokens from `theme.css` via CSS variables when needed
- All colors, radii, and shadows must come from the design system — no hardcoded one-off values
- Mobile-first responsive: start with base styles, layer on `md:` and `lg:` breakpoints

### Styling (WordPress)
- Plain CSS only — no Tailwind, no Sass
- All styles go in `assets/css/custom.css`
- Use the same CSS custom properties from `style.css` for consistency with the React site
- WordPress theme must visually match the React site's navbar, footer, and overall aesthetic

### WordPress Theme
- The function `mindtific_main_site_url()` generates links back to the React app (strips `/blog` from URL)
- Navbar: Methodology and Philosophy link to the React app; Blog link stays in WordPress
- Blog link in navbar should always show the active state
- No Elementor or page builder dependencies — theme is self-contained PHP

### Animations
- Use Framer Motion (`motion`) for React animations
- WordPress uses CSS `@keyframes` and transitions to approximate the same feel
- Always respect `prefers-reduced-motion`

### Build & Deploy
- `npm run build` / `pnpm run build` — outputs to `dist/`
- **FTP host:** `hig.fyd.mybluehost.me` (user: `claude123@mindtific.com`)
- **Document root:** `/home3/higfydmy/public_html/website_b21ee937/` (FTP user `claude123@mindtific.com` is chrooted here, so FTP `/` = this path)
- Upload `dist/` contents to FTP root `/` (excluding `blog/`, `.well-known/`, `cgi-bin/`)
- Upload `.htaccess` to FTP root `/`
- Deploy command: `lftp -u "user,pass" host -e "set ssl:verify-certificate no; mirror -R --overwrite --exclude blog/ --exclude .well-known/ --exclude cgi-bin/ --exclude public_html/ dist/ /; put .htaccess -o /.htaccess; quit"`
- WordPress theme: zip `wordpress-theme/mindtific/` and install via WP Admin → Appearance → Themes

## Communication Style

Caveman mode. Terse. Direct. No pleasantries. No summaries after code.
No explanation unless asked. Code speaks. Silence is acceptable.
