---
name: new-tool
description: Scaffold a new self-contained online tool component in src/components/tools. Use when the user asks to create or add a new tool for the /tools pages.
---

# New Tool

Each tool is a single self-contained `.astro` file in `src/components/tools/`.
It is auto-registered by `src/lib/registry.ts` via
`import.meta.glob("../components/tools/*.astro")` — never add manual listings anywhere else.
Pages `src/pages/tools/index.astro` and `src/pages/tools/[id].astro` read from the registry.

## Steps

1. Derive the file name from the kebab-case id:
   `src/components/tools/<kebab-case-id>-tool.astro`
   (e.g. `json-formatter` → `json-formatter-tool.astro`,
   `base64` → `base64-tool.astro`).
   File names must be kebab-case per `AGENTS.md` (## Naming) — never
   PascalCase/camelCase.
2. Scaffold from `references/tool-template.md`: fill in `metadata`,
   prefix element ids with the tool id, implement the real UI + logic
   (no TODO stubs unless the user asks for one).
3. Run `bunx astro check` and fix all errors and warnings.

Ask the user for any missing metadata (id, name, description, icon) if not provided.
