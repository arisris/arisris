# AGENTS.md

## Overview

Astro + Cloudflare + Bun. Static assets in `public/`, pages in `src/pages/`.

## Commands

- `bun x astro check` — Verify changes

## Naming

- All files and directories in `src/` must use kebab-case (lowercase, words separated by `-`). Example: `src/layouts/admin-layout.astro`, `src/components/tools/base64-tool.astro`, `src/lib/dark-mode-script.ts`.
- Keep framework conventions as-is: `content.config.ts`, `index.astro`, `[id].astro`, `[tag].astro`.
- Component import identifiers stay PascalCase (e.g. `import Layout from "../layouts/layout.astro"`); only file paths are kebab-case.

## Rules

- Do NOT run build on every code change. Only when explicitly asked.
- Do NOT start the dev server yourself. The user runs it.
- Use the `browse` tool for verification when needed.
