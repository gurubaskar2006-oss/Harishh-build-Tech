<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## HARISHH BUILD TECH — Repository Conventions

- **Package Manager:** `pnpm`
- **Content Configuration:** Keep all copy, service definitions, project concepts, video paths, and contact placeholders centralized in `src/config/`. Never hardcode unverified phone numbers, emails, client counts, awards, or testimonials.
- **Original Assets:** Never delete or overwrite the source files in `videos/`. Web-optimized assets live in `public/sequences/` (79 WebP frames per sequence) and `public/images/`.
- **Scroll-Controlled Sequences:** The three architectural transformations (`hero`, `exterior`, `interior`) are rendered as scroll-scrubbed HTML `<canvas>` sequences via `src/components/ui/ScrollSequenceCanvas.tsx` and GSAP `ScrollTrigger` (with `prefers-reduced-motion` static fallbacks). Do not replace them with autoplaying `<video>` tags.

