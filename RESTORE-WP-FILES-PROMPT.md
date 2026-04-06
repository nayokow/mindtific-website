# Prompt: Restore 4 Missing WordPress Theme Files

Paste this into Claude Code from the `Mindtific-Website` project root:

---

```
4 files in the WordPress theme were lost to iCloud sync corruption and need to be recreated. The theme lives at `wordpress-theme/mindtific/`. All other theme files are intact — use them (especially `style.css`, `functions.php`, `header.php`, `footer.php`, `archive.php`, `search.php`, `single.php`, `index.php`) as your source of truth for design tokens, markup conventions, and class naming.

## Design context
- Brand colors: navy (#152A6E), coral (#E8846B), sage-green (#7CB98B), warm-cream (#FAF7F2)
- Fonts: Inter (body), Space Mono (accents) — loaded via Google Fonts
- The theme matches the main React/Vite site's design system

## Files to recreate

### 1. `assets/css/custom.css`
- Enqueued in `functions.php` line 100-105, depends on `mindtific-style` (the main `style.css`)
- Should contain component-level styles that extend `style.css`: blog card hover states, post content typography, responsive adjustments, category badges, reading-time labels, featured image treatments
- Reference the CSS custom properties already defined in `style.css` `:root` block
- Do NOT duplicate what's already in `style.css`

### 2. `assets/css/editor-style.css`
- Registered at `functions.php` line 64 via `add_editor_style()`
- Gutenberg block editor stylesheet — should import/mirror the key typography and color variables from `style.css` so the editor WYSIWYG matches the frontend
- Standard WP editor-style conventions: scope to `.editor-styles-wrapper`

### 3. `assets/js/navigation.js`
- Enqueued at `functions.php` line 108-114, loaded in footer, no dependencies
- Mobile navigation toggle script for the `primary` nav menu registered in `functions.php` line 38
- Should handle: hamburger menu open/close, body scroll lock when menu is open, accessible keyboard/focus trap, close on Escape key, close on click outside
- Reference the header markup in `header.php` for the exact selectors and class names

### 4. `template-parts/content.php`
- Called via `get_template_part('template-parts/content')` in `archive.php` line 76 and `search.php` line 58
- A post excerpt card for listing pages — should output: post thumbnail (using `mindtific-card` image size registered in `functions.php` line 34), category badge, title with permalink, excerpt, author + date + reading time (use `mindtific_reading_time()` from `functions.php` line 158)
- Match the card structure and class naming conventions used in `single.php` and `archive.php`

Read the existing theme files for exact markup patterns and class names before writing. Create all 4 files.
```
