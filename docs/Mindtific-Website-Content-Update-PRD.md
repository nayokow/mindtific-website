# Mindtific Website Content Update — PRD

**Version:** 1.0
**Date:** 2026-03-21
**Author:** Nayoko Wicaksono
**Status:** Draft

---

## 1. Problem Statement

The Mindtific website currently communicates a Phase 1 product: "Smart Workbooks That Help Parents Help Their Kids" — a workbook + coaching script tool. The actual product has evolved into a comprehensive trust-based platform with an AI parental coach, mission engine, gamification system, philosophy-based personalization, micro-communities (Curiosity Circles), Memory Cards, and developmental tracking across 6 domains.

**The gap:** The website describes ~30% of what the product actually offers. Key capabilities (missions, community, gamification, philosophy assessment, data-driven personalization) are invisible. New pages the product demands (Features, Community, Pricing, Philosophy Quiz) don't exist. The brand positioning ("trusted platform for parents") is absent from the current copy.

**Business impact:** Parents who discover Mindtific via the website form an incomplete mental model of the product. They expect a workbook + coaching scripts, not a full parenting practice platform. This creates conversion friction, underwhelming first impressions, and misaligned expectations during onboarding.

---

## 2. Target Audience

- **Primary implementer:** Frontend developer(s) working on the Mindtific-Website React codebase (React Router, Framer Motion, Tailwind, Lucide icons)
- **Content stakeholders:** Nayoko (founder/CEO) for voice approval on all copy changes
- **End users of the website:** Values-driven parents of young children (ages 2–8) who are considering Mindtific

---

## 3. Value Proposition

**For parents visiting the website:** They understand what Mindtific actually is — a trusted platform with data-driven coaching, physical workbooks, daily rituals, and community — and can self-select into the right conversion path (philosophy quiz, app signup, or workbook purchase).

**For the business:** Website accurately represents the evolved product, reducing expectation mismatch during onboarding. Philosophy Quiz becomes the primary organic acquisition funnel. Authority content (blog) establishes SEO foundation for "most trusted parental coach" positioning.

---

## 4. User Stories

**US-1:** As a first-time visitor, I want to immediately understand what Mindtific does and who it's for, so that I can decide in 10 seconds if this is relevant to me.

**US-2:** As a values-driven parent, I want to discover my parenting philosophy/archetype through an interactive quiz, so that I feel personally seen by the platform before signing up.

**US-3:** As a parent evaluating Mindtific, I want to see how the full product works (coaching + missions + community + tracking), so that I understand the value beyond just workbooks.

**US-4:** As a parent building trust, I want to read the founder's story and the science behind the methodology, so that I feel confident this isn't just another edtech app.

**US-5:** As a parent seeking guidance, I want to browse free coaching scripts and parenting insights on the blog, so that I can experience Mindtific's coaching quality before committing.

**US-6:** As a returning visitor, I want to quickly find pricing and feature details, so that I can make a purchase decision.

**US-7:** As a mobile user, I want all new pages and updated content to work perfectly on my phone, so that my experience matches desktop quality.

---

## 5. Functional Requirements

### 5.1 Navigation Updates

**File:** `src/app/components/Navbar.tsx`

- [ ] Update nav links: `Our Approach` (replaces Methodology), `How It Works` (new), `Insights` (replaces Blog), `Philosophy Quiz` (new, primary CTA style)
- [ ] Change primary CTA button text from "Get Started" → "Discover Your Parenting Style" (links to `/quiz`)
- [ ] Add secondary CTA "Get the App" (links to `https://app.mindtific.com`)
- [ ] Update mobile menu with same link structure

**File:** `src/app/components/Footer.tsx`

- [ ] Update tagline from "Embracing the analog-backed digital play…" → "The platform parents trust to raise curious, resilient kids."
- [ ] Update Quick Links to match new nav: Our Approach, How It Works, Insights, Philosophy Quiz, Community, Pricing
- [ ] Add social media links section (Instagram, LinkedIn, YouTube)

### 5.2 Routes

**File:** `src/app/routes.tsx`

Add the following routes:

```
/                    → HomePage (updated)
/our-approach        → OurApproachPage (replaces /methodology + /philosophy merged)
/how-it-works        → HowItWorksPage (new)
/quiz                → PhilosophyQuizPage (new — primary conversion funnel)
/insights            → InsightsPage (replaces /blog)
/about               → AboutPage (new — founder story)
/community           → CommunityPage (new — P1)
/pricing             → PricingPage (new — P1)
/methodology         → redirect to /our-approach
/philosophy          → redirect to /our-approach
/manifesto           → redirect to /our-approach
/terms-of-service    → TermsOfServicePage (unchanged)
/privacy-policy      → PrivacyPolicyPage (unchanged)
```

### 5.3 Home Page Updates

**File:** `src/app/pages/HomePage.tsx`
**Current section order:** HeroSection → MethodologySection → GapSection → PillarsSection → ProductEcosystem
**New section order:** HeroSection → GapSection → CoachingPromiseSection → PillarsSection → SocialProofSection → QuizCTASection

#### 5.3.1 HeroSection Update

**File:** `src/app/components/home/HeroSection.tsx`

| Element | Current | New |
|---------|---------|-----|
| Badge | "Workbooks + Parent Coaching App" | "The Trusted Platform for Parents" |
| Headline | "Smart Workbooks That Help Parents Help Their Kids" | "The platform parents trust to raise curious, resilient kids." |
| Sub-headline | "Physical workbooks for kids, paired with an AI app for parents…" | "Data-driven coaching personalized to your family. Hands-on workbooks. Daily rituals. A community of families on the same path." |
| Primary CTA | "Get Started Today" → app.mindtific.com | "Discover Your Parenting Style" → /quiz |
| Secondary CTA | "Watch Demo" | "See How It Works" → /how-it-works |
| Differentiator chips | Keep 3 chips, update labels: "Data-Driven Coaching" (replaces "Physical Workbooks"), "Personalized to Your Values" (replaces "AI Coaching for Parents"), "5-Second Scripts" (keep) |

#### 5.3.2 GapSection — Keep + Add 4th Failure Mode

**File:** `src/app/components/home/GapSection.tsx`

- [ ] Keep headline: "Parents want to help, but don't know how"
- [ ] Keep the 6 PM scenario copy
- [ ] Add 4th card: `{ icon: "📲", title: "Download another app", description: "Your child uses it alone — you're still on the outside looking in" }`
- [ ] Grid changes from `md:grid-cols-3` → `md:grid-cols-2 lg:grid-cols-4`

#### 5.3.3 NEW: CoachingPromiseSection (replaces MethodologySection on home)

**New file:** `src/app/components/home/CoachingPromiseSection.tsx`

Four cards in the coaching voice (not feature-listing):

1. "When your child is stuck" → "You'll know exactly what to say — in 5 seconds, personalized to your child."
2. "When weekends feel aimless" → "You'll have a mission designed for your family's values."
3. "When you wonder if it's working" → "You'll see growth across six developmental domains."
4. "When you feel alone in this" → "You'll have a circle of 15 parents who get it."

CTA: "See How It Works" → /how-it-works

#### 5.3.4 PillarsSection — Keep As-Is

**File:** `src/app/components/home/PillarsSection.tsx`

- [ ] No content changes. "The Skills AI Can't Replace" framing is strong.
- [ ] Update CTA: "See the Workbooks" → "Explore Our Approach" → /our-approach

#### 5.3.5 NEW: SocialProofSection (replaces ProductEcosystem on home)

**New file:** `src/app/components/home/SocialProofSection.tsx`

- [ ] Parent testimonials (transformation-focused: "I stopped giving answers and started asking questions")
- [ ] Key metrics: quality time hours, missions completed, families served
- [ ] Philosophy archetype distribution teaser: "32% of Mindtific parents are Explorers — what are you?"

#### 5.3.6 NEW: QuizCTASection (bottom of home page)

**New file:** `src/app/components/home/QuizCTASection.tsx`

- [ ] Headline: "What kind of parent are you?"
- [ ] 2–3 interactive value-selection cards (subset of the philosophy assessment)
- [ ] Archetype teaser result
- [ ] CTA: "See your full profile" → /quiz (or signup gate)
- [ ] Full-width gradient background (Navy → Coral), consistent with current CTA section styling

### 5.4 New Pages

#### 5.4.1 Our Approach Page (P0)

**New file:** `src/app/pages/OurApproachPage.tsx`

Merges current MethodologyPage + PhilosophyPage into one coherent narrative:

1. **Hero:** "Our Approach" badge + headline: "Coaching that starts from your values, delivers in the moment, and shows the growth."
2. **Three Commitments Section:** The Parent is the Expert / Struggle is the Curriculum / Technology Protects the Human Space
3. **The Coaching Loop:** Visual/animated walkthrough: Workbook → Struggle detected → Parent alert → Coaching script → Child breakthrough
4. **The Four Skills AI Can't Replace:** Reuse PillarsSection content (Critical Thinking, Frustration Tolerance, Questioning, Problem-Solving)
5. **The Science Behind It:** Research citations on parent involvement, guided struggle, developmental domains
6. **Six Values in Practice:** Each value → specific platform behavior (reuse PhilosophyPage values data with product mapping)
7. **Founder Story Section:** Nayoko's photo + quote + link to /about
8. **CTA:** "Discover Your Parenting Style" → /quiz

#### 5.4.2 How It Works Page (P0)

**New file:** `src/app/pages/HowItWorksPage.tsx`

Temporal framing (not feature-listing):

1. **Your First Day:** Download, take philosophy quiz, get first Spark mission, experience first coaching script
2. **Your First Week:** Daily coaching moments, first badge, habit formation
3. **Your First Month:** Weekly Bond rituals, join a Curiosity Circle, see developmental progress
4. **Your Family's Journey:** Seasonal badges, year-in-review, Memory Card archive, growth arcs
5. **Product deep-dive accordion/tabs:** Mission types, badge system, Memory Cards, Curiosity Circles, co-play, progress dashboard
6. **CTA:** "Start Your Practice" → app.mindtific.com

#### 5.4.3 Philosophy Quiz Page (P0 — Primary Conversion Funnel)

**New file:** `src/app/pages/PhilosophyQuizPage.tsx`

- [ ] Landing copy: "What kind of parent are you? Discover your parenting style in 2 minutes."
- [ ] 3–5 value selections from a visual grid (subset of the 36 values in the full assessment)
- [ ] Archetype reveal: name, emoji, 3-sentence description, top developmental priority
- [ ] Signup gate: "Get your full archetype profile + personalized missions" → app signup
- [ ] Social share: "I'm a [archetype] parent on Mindtific" → share card
- [ ] OpenGraph meta tags for social sharing
- [ ] SEO targets: "parenting style quiz", "what kind of parent am I", "parenting personality test"

#### 5.4.4 About / Founder Page (P0)

**New file:** `src/app/pages/AboutPage.tsx`

- [ ] Nayoko's origin story: what he saw, what he tried, what insight led to Mindtific
- [ ] The philosophical conviction: why the parent is the irreplaceable variable
- [ ] The "why now" framing: AI changes everything — the skills that matter most are ones machines can't teach
- [ ] Warm, real photo (reuse founder photo from current PhilosophyPage)
- [ ] Link to founder reflections in /insights

#### 5.4.5 Insights Page (P0 — Authority Engine)

**New file:** `src/app/pages/InsightsPage.tsx`

- [ ] Blog listing page with category filters: Coaching Scripts, Parenting Science, Founder Reflections, Community Stories
- [ ] Content source: WordPress (existing `/blog` setup) or new headless CMS
- [ ] Each post card shows: title, category badge, reading time, excerpt
- [ ] Priority content at launch: 4 articles (1 coaching script, 1 science article, 1 founder reflection, 1 community story)

#### 5.4.6 Community Page (P1)

**New file:** `src/app/pages/CommunityPage.tsx`

- [ ] How Curiosity Circles work (visual explainer: 15 members, monthly goals, Activity Wall)
- [ ] Community guidelines and safety
- [ ] Testimonials from Circle members
- [ ] Monthly challenge preview
- [ ] CTA: "Find Your Circle" → app signup

#### 5.4.7 Pricing Page (P1)

**New file:** `src/app/pages/PricingPage.tsx`

- [ ] Tiered as coaching depth: "Coaching Essentials" / "Full Coaching Practice" / "Coaching Community"
- [ ] Workbook pricing (physical product)
- [ ] FAQ section addressing common objections
- [ ] CTA per tier → app.mindtific.com or workbook purchase

### 5.5 Content & Messaging Rules (All Pages)

| Context | Say This | Never This |
|---------|----------|------------|
| What Mindtific is | The trusted platform for parents / Your parenting partner | An educational app / Edtech / Learning platform |
| The AI coach | Your coaching partner / Data-driven guidance personalized to your family | AI tutor / Robot teacher / Algorithm |
| What parents get | Confidence, language, rhythm, community, a practice | Tools, features, content library |
| Progress framing | Your growth / Your family's journey | Scores, rankings, percentiles, optimization |
| Community | Your circle / Fellow parents / Your coaching group | Users, subscribers, audience |
| CTA tone | Invitational: "Discover," "Explore," "Start your practice" | Transactional: "Sign up now," "Don't miss out," "Free trial" |
| Emotional register | Calm confidence, warmth, grounded hope | Urgency, fear, guilt, FOMO |

### 5.6 Technical Requirements

- [ ] All new pages use existing design system: Tailwind, Framer Motion, Lucide icons, `ImageWithFallback` component
- [ ] Colors: Navy (#152A6E), Coral (#E8846B), Sage (#7CB98B), Amber (#F5A623), Warm White (#FDFBF7), Charcoal (#2D3436), Grey (#6B7280)
- [ ] All pages must be fully responsive (mobile-first)
- [ ] Philosophy Quiz requires client-side state management (React `useState` / `useReducer`)
- [ ] Philosophy Quiz needs OpenGraph meta tags (`react-helmet-async` or equivalent)
- [ ] SEO: Each new page needs proper `<title>` and `<meta description>`
- [ ] Redirects: `/methodology` → `/our-approach`, `/philosophy` → `/our-approach`, `/manifesto` → `/our-approach`
- [ ] WordPress blog integration for `/insights` (existing `/blog` path already has WP setup)
- [ ] Lazy-load new page components for bundle size control

---

## 6. Out of Scope

- **App changes:** No changes to the mindtific-webapp or mobile app
- **Backend/API:** No new API endpoints (philosophy quiz runs client-side with static data)
- **Workbook e-commerce:** No checkout flow on website — pricing page links to external purchase
- **For Schools page:** Deferred to P2
- **CMS migration:** Blog uses existing WordPress setup; no CMS migration in this phase
- **Internationalization:** English only
- **A/B testing infrastructure:** Not in scope (tagline testing done manually via deploy cycles)
- **Video production:** "Watch Demo" / "Watch Video" CTAs can link to placeholder or YouTube embed — video production is separate workstream

---

## 7. Success Metrics

| Metric | Current Baseline | Target (90 days post-launch) |
|--------|-----------------|------------------------------|
| Philosophy Quiz completion rate | N/A (doesn't exist) | 40%+ of quiz page visitors complete |
| Quiz → Signup conversion | N/A | 25%+ of quiz completers sign up |
| Average time on Home page | TBD (measure pre-launch) | +30% increase |
| Bounce rate (Home) | TBD | -20% reduction |
| Blog organic traffic | TBD | 500+ monthly visits within 90 days |
| Pages per session | TBD | +40% increase (more pages to explore) |
| "How It Works" page views | N/A | Top 3 most visited page |
| SEO ranking: "parenting style quiz" | Unranked | Top 50 within 90 days |

---

## Appendix A: File Map (Current → New)

| Current File | Action | New File / Notes |
|---|---|---|
| `src/app/routes.tsx` | **MODIFY** | Add new routes, add redirects |
| `src/app/pages/HomePage.tsx` | **MODIFY** | New section order and imports |
| `src/app/components/home/HeroSection.tsx` | **MODIFY** | Update all copy, CTAs, badge, chips |
| `src/app/components/home/GapSection.tsx` | **MODIFY** | Add 4th card, adjust grid |
| `src/app/components/home/MethodologySection.tsx` | **ARCHIVE** | Remove from HomePage; content absorbed into OurApproachPage |
| `src/app/components/home/PillarsSection.tsx` | **MODIFY** | Update CTA only |
| `src/app/components/home/ProductEcosystem.tsx` | **ARCHIVE** | Replace with SocialProofSection on home |
| `src/app/components/Navbar.tsx` | **MODIFY** | New links, new CTAs |
| `src/app/components/Footer.tsx` | **MODIFY** | New tagline, new links |
| `src/app/pages/MethodologyPage.tsx` | **ARCHIVE** | Redirect to /our-approach |
| `src/app/pages/PhilosophyPage.tsx` | **ARCHIVE** | Content merged into OurApproachPage |
| — | **CREATE** | `src/app/components/home/CoachingPromiseSection.tsx` |
| — | **CREATE** | `src/app/components/home/SocialProofSection.tsx` |
| — | **CREATE** | `src/app/components/home/QuizCTASection.tsx` |
| — | **CREATE** | `src/app/pages/OurApproachPage.tsx` |
| — | **CREATE** | `src/app/pages/HowItWorksPage.tsx` |
| — | **CREATE** | `src/app/pages/PhilosophyQuizPage.tsx` |
| — | **CREATE** | `src/app/pages/AboutPage.tsx` |
| — | **CREATE** | `src/app/pages/InsightsPage.tsx` |
| — | **CREATE** | `src/app/pages/CommunityPage.tsx` (P1) |
| — | **CREATE** | `src/app/pages/PricingPage.tsx` (P1) |

---

## Appendix B: Priority Phases

**P0 — Immediate (Sprint 1–2):**
- Home page content rewrite (Hero, Gap +4th card, CoachingPromise, PillarsSection CTA, SocialProof, QuizCTA)
- Our Approach page (merged Methodology + Philosophy)
- How It Works page
- Philosophy Quiz page
- About / Founder page
- Insights page (blog listing shell + 4 launch articles)
- Navigation + Footer updates
- Route updates + redirects

**P1 — Next Sprint:**
- Community page
- Pricing page
- Blog content pipeline (4 articles/month)

**P2 — Future:**
- For Schools page
- SEO optimization pass
- A/B testing on taglines and quiz conversion

---
---

# Implementation Prompt

> Use the following prompt when working with a developer or AI coding agent to implement the website content update. It contains all the context, file references, copy, and technical constraints needed to execute the PRD above.

---

## PROMPT: Mindtific Website Content Update

You are updating the Mindtific marketing website. The codebase is at `Mindtific-Website/`. It uses React (React Router v7), Framer Motion for animations, Tailwind CSS for styling, and Lucide React for icons. The site has a warm, modern aesthetic with the color palette: Navy (#152A6E), Coral (#E8846B), Sage (#7CB98B), Amber (#F5A623), Warm White (#FDFBF7), Charcoal (#2D3436), Grey (#6B7280).

### CONTEXT

Mindtific has evolved from a "workbook + coaching scripts" product into a comprehensive parenting platform. The website copy is outdated and needs to reflect the new brand positioning:

**Brand positioning:** "The platform parents trust to raise curious, resilient kids — through data-driven coaching personalized to your family, hands-on workbooks, daily rituals, and a community of families on the same path."

**Key messaging rules:**
- Call Mindtific "the trusted platform for parents" — never "an educational app" or "edtech"
- The AI coach = "your coaching partner" / "data-driven guidance personalized to your family" — never "AI tutor" or "algorithm"
- Progress = "your growth" / "your family's journey" — never "scores" or "rankings"
- CTAs should be invitational ("Discover," "Explore," "Start your practice") — never transactional ("Sign up now," "Don't miss out")
- Emotional register: calm confidence, warmth, grounded hope — never urgency, fear, or guilt

### TASK 1: Update Home Page

**File: `src/app/pages/HomePage.tsx`**

Change the section order to:
```tsx
<HeroSection />
<GapSection />
<CoachingPromiseSection />   // NEW — replaces MethodologySection
<PillarsSection />
<SocialProofSection />       // NEW — replaces ProductEcosystem
<QuizCTASection />           // NEW — bottom CTA
```

Remove imports for `MethodologySection` and `ProductEcosystem`. Do not delete those files — move them to an `_archive/` folder or keep them for reference in OurApproachPage.

### TASK 2: Update HeroSection

**File: `src/app/components/home/HeroSection.tsx`**

Replace copy:

| Element | Current | New |
|---------|---------|-----|
| Badge text | "Workbooks + Parent Coaching App" | "The Trusted Platform for Parents" |
| `<h1>` | "Smart Workbooks That Help Parents Help Their Kids" | "The platform parents trust to raise curious, resilient kids." |
| `<p>` sub-headline | "Physical workbooks for kids, paired with an AI app for parents. When your child gets stuck, the app tells you exactly what to say to guide them through it — no expertise required." | "Data-driven coaching personalized to your family. Hands-on workbooks. Daily rituals. A community of families on the same path." |
| Primary CTA text | "Get Started Today" | "Discover Your Parenting Style" |
| Primary CTA link | `https://app.mindtific.com` | `/quiz` |
| Secondary CTA text | "Watch Demo" | "See How It Works" |
| Secondary CTA link | (none) | `/how-it-works` |
| Chip 1 label | "Physical Workbooks" / "Not another screen" | "Data-Driven Coaching" / "Personalized to your family" |
| Chip 2 label | "AI Coaching for Parents" / "Not for kids" | "Personalized to Your Values" / "Philosophy-first approach" |
| Chip 3 label | "5-Second Scripts" / "Know what to say" | "5-Second Scripts" / "Know what to say" (keep) |

Keep the hero image, floating notification cards, and animation behavior unchanged.

### TASK 3: Update GapSection

**File: `src/app/components/home/GapSection.tsx`**

Add a 4th card to the failure modes grid:
```tsx
{
  icon: "📲",
  title: "Download another app",
  description: "Your child uses it alone — you're still on the outside looking in"
}
```

Change grid: `md:grid-cols-3` → `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`

### TASK 4: Create CoachingPromiseSection

**New file: `src/app/components/home/CoachingPromiseSection.tsx`**

Section header: "What Mindtific gives you" (subtitle: "Not features. A practice.")

Four cards, each with an icon, a "when" scenario, and a "you'll" promise:

1. Icon: `MessageCircle` | "When your child is stuck" → "You'll know exactly what to say — in 5 seconds, personalized to your child and your values."
2. Icon: `Compass` (or `Target`) | "When weekends feel aimless" → "You'll have a mission designed for your family's values and your child's developmental stage."
3. Icon: `TrendingUp` | "When you wonder if it's working" → "You'll see growth across six developmental domains — no rankings, just your family's journey."
4. Icon: `Users` | "When you feel alone in this" → "You'll have a circle of 15 parents on the same path, with shared goals and real accountability."

CTA button: "See How It Works" → `/how-it-works`

Use the same card styling as PillarsSection (white cards, rounded-[20px], gradient icon backgrounds, hover lift).

### TASK 5: Create SocialProofSection

**New file: `src/app/components/home/SocialProofSection.tsx`**

Three sub-sections:
1. **Testimonial carousel/grid** — 3 parent quotes (transformation-focused, e.g., "I stopped giving answers and started asking questions")
2. **Metrics row** — 3 stats: "10,000+ Families", "50,000+ Missions Completed", "143 avg. quality hours/year"
3. **Archetype teaser** — "32% of Mindtific parents are Explorers — what are you?" with mini visual + CTA to /quiz

### TASK 6: Create QuizCTASection

**New file: `src/app/components/home/QuizCTASection.tsx`**

Full-width gradient section (match existing CTA sections: `bg-gradient-to-br from-[#152A6E] via-[#2E4A8E] to-[#152A6E]`).

- Headline (white): "What kind of parent are you?"
- Subtitle (white/80): "Discover your parenting philosophy in 2 minutes. Get personalized mission recommendations."
- Primary CTA: "Take the Quiz" → `/quiz` (Coral button)
- Optional: 3 archetype preview cards floating/animated

### TASK 7: Update PillarsSection CTA

**File: `src/app/components/home/PillarsSection.tsx`**

Change CTA button text: "See the Workbooks" → "Explore Our Approach"
Change CTA link: add `onClick={() => window.location.href = '/our-approach'}` or wrap in `<Link to="/our-approach">`

### TASK 8: Update Navbar

**File: `src/app/components/Navbar.tsx`**

Desktop nav links (center):
```
Our Approach → /our-approach
How It Works → /how-it-works
Insights → /insights (use <a href="/insights"> since blog may be WP)
About → /about
```

Primary CTA button: "Discover Your Style" → `/quiz`

Update mobile menu to match.

### TASK 9: Update Footer

**File: `src/app/components/Footer.tsx`**

- Tagline: "The platform parents trust to raise curious, resilient kids."
- Quick Links: Our Approach, How It Works, Insights, About, Community, Pricing
- Keep Contact Us section unchanged

### TASK 10: Update Routes

**File: `src/app/routes.tsx`**

```tsx
import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "@/app/components/RootLayout";
import { HomePage } from "@/app/pages/HomePage";
import { OurApproachPage } from "@/app/pages/OurApproachPage";
import { HowItWorksPage } from "@/app/pages/HowItWorksPage";
import { PhilosophyQuizPage } from "@/app/pages/PhilosophyQuizPage";
import { AboutPage } from "@/app/pages/AboutPage";
import { InsightsPage } from "@/app/pages/InsightsPage";
import { TermsOfServicePage } from "@/app/pages/TermsOfServicePage";
import { PrivacyPolicyPage } from "@/app/pages/PrivacyPolicyPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "our-approach", Component: OurApproachPage },
      { path: "how-it-works", Component: HowItWorksPage },
      { path: "quiz", Component: PhilosophyQuizPage },
      { path: "about", Component: AboutPage },
      { path: "insights", Component: InsightsPage },
      { path: "terms-of-service", Component: TermsOfServicePage },
      { path: "privacy-policy", Component: PrivacyPolicyPage },
      // Redirects for old routes
      { path: "methodology", element: <Navigate to="/our-approach" replace /> },
      { path: "philosophy", element: <Navigate to="/our-approach" replace /> },
      { path: "manifesto", element: <Navigate to="/our-approach" replace /> },
    ],
  },
]);
```

### TASK 11: Create New Pages (P0)

Create these page files following the existing pattern (Framer Motion animations, consistent section spacing `py-16 md:py-24`, max-width `max-w-[1440px]`, consistent heading styles):

1. **`src/app/pages/OurApproachPage.tsx`** — Merges MethodologyPage + PhilosophyPage content. Sections: Hero → Three Commitments → Coaching Loop → Four Skills → Science → Six Values → Founder Preview → CTA
2. **`src/app/pages/HowItWorksPage.tsx`** — Temporal journey: Your First Day → Week → Month → Family's Journey. Accordion/tabs for product deep-dive.
3. **`src/app/pages/PhilosophyQuizPage.tsx`** — Interactive quiz with `useState` for step management. 3–5 value selections → archetype reveal → signup gate → social share.
4. **`src/app/pages/AboutPage.tsx`** — Founder story with photo, philosophy conviction, "why now" AI framing.
5. **`src/app/pages/InsightsPage.tsx`** — Blog listing with category filters. Can initially be a static grid of 4 launch articles with links.

### CONSTRAINTS

- Do NOT delete any existing files. Move archived components to `_archive/` folder.
- Maintain existing animation patterns (Framer Motion `initial/animate/whileInView`).
- All images use `ImageWithFallback` component.
- Keep existing CSS custom properties (`--shadow-button`, `--shadow-card`, `--shadow-nav`).
- Philosophy Quiz must work without backend — use client-side state with static archetype data.
- Maintain existing responsive breakpoints (`md:`, `lg:`).
- SEO: Each page needs `<title>` and `<meta description>` via document.title or helmet equivalent.

### DESIGN SYSTEM REFERENCE

```
Colors:
  Navy:       #152A6E  (primary brand, headers, CTAs)
  Coral:      #E8846B  (accent, highlights)
  Sage:       #7CB98B  (success, growth)
  Amber:      #F5A623  (warnings, nudges)
  Warm White: #FDFBF7  (backgrounds)
  Charcoal:   #2D3436  (body text)
  Grey:       #6B7280  (secondary text)

Rounded corners: 2xl (buttons), [20px]-[30px] (cards/sections)
Shadows: var(--shadow-button), var(--shadow-card), var(--shadow-nav)
Typography: System font stack (already configured in Tailwind)
Icon library: lucide-react
Animation library: framer-motion (imported as "motion/react")
Router: react-router v7
```
