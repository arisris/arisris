# AGENTS.md

Astro + Cloudflare + Bun. Static assets in `public/`, pages in `src/pages/`.

## Tools

Each tool is self-contained in `src/components/tools/*.astro` with co-located metadata:

```astro
---
export const metadata = { id: "base64", name: "...", description: "...", icon: "ri--..." };
---
```

`src/components/tools/registry.ts` auto-discovers them via `import.meta.glob("./*.astro")`.
To add a tool: invoke the `new-tool` skill (agent scaffolds
`src/components/tools/<Name>Tool.astro` with `metadata` export).
No manual listing elsewhere.
Pages `src/pages/tools/index.astro` and `src/pages/tools/[id].astro` read from the registry.

## Commands

- `bun install` — install dependencies
- `bun dev` — local dev server (`localhost:4321`)
- `bun run build` — production build

## Agent Rules

- Do NOT run build on every code change. Only when explicitly asked.
- Do NOT start the dev server yourself. The user runs it.
- Use the `browse` tool for verification when needed.
- Always run `bunx astro check` to verify changes. Fix all errors and warnings.
