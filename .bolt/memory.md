# Project memory

## Product intent & audience

- Personal portfolio for Aditya Joshi, full-stack (MERN/Next.js) and AI developer based in Hyderabad, India; B.Tech CSE (AI & ML), expected Jun 2027 (KNRR College).
- Audience: recruiters, hiring managers, collaborators — emphasizing AI/LLM projects, production cloud work, and measurable impact metrics.
- Single-page experience: dark hero → filterable work grid → editorial statement + featured spotlight → experience → skills/education → dark footer.

## Brand personality & voice

- Editorial creative-studio feel: confident, technical, minimal, typography-driven.
- Copy mixes bold sans-serif statements with light serif subtitles and monospace metadata (tags, dates, metrics, subtitles).
- Content speaks to production-readiness and quantified outcomes (e.g., ~60% fewer API calls, 3x render speed).

## Visual design & UX direction

- Dual-tone system: cinematic black hero/footer (#000, white text, gray #A3A3A3 details, #333 dividers) alternating with white editorial sections (black text).
- Accent palette: Hot Pink #E6007E (work filter active pills), Yellow #FFD400 (engineering section accents, underline highlights, active sub-pills).
- Typography hierarchy: massive ultra-bold display headings ("Aditya.", "Work", "ADITYA JOSHI"), light/thin serif for editorial statements and role subtitles, monospace for uppercase tags/pills/dates.
- Work grid: 4 cols desktop / 2 tablet / 1 mobile, 16:9 thumbnails with hover zoom + subtle overlay; card shows monospace category tag + bold title.
- Asymmetric 65/35 split for featured spotlight; editorial split layout for experience.
- Footer pattern: rows of bold category label | pipe | inline links; "Return to Top ↑" smooth scroll; brand marks "AJ.DEV" and "ADITYA JOSHI".
- Hero layout: top hairline-bordered nav row (white icons), left-aligned vertical menu, center massive wordmark + monospace subtitle, bottom-left/bottom-right monospace info badges.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind, lucide-react icons only; `@/` path alias (per `.bolt/prompt`).
- Interactions implemented: working category filter tabs, slide-out nav drawer (backdrop blur, Esc to close), project detail modal per card, smooth scroll navigation.
- Project modal content: full description, tech stack, key metrics, Live Demo / GitHub buttons.
- Four portfolio projects: AJAI 2.0 (AI chat, Next.js/Gemini/Groq/Tavily), Loopin (social platform, Next.js 16), ResuMentor (AI resume quiz, Gemini), Legal AI Semantic Search MCP Server (Express/Bun/Qdrant/AWS).
- Production build, lint, and type checks pass; unused imports cleaned up.
- Social/GitHub/LinkedIn buttons currently anchor to contact section rather than real profile URLs (placeholder decision).

## Open questions & assumptions

- Real LinkedIn/GitHub/profile URLs and a hosted resume file need to be supplied to replace contact-section anchors.
- "Download Resume" link target not yet defined.
- Exact thumbnail visuals for project cards (screenshots vs. generated/abstract art) may need final assets.
- Dates on experience roles (2026 internships) are as provided; verify against final resume.