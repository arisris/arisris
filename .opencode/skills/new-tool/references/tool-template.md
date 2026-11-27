# Tool Template

Bare skeleton for `src/components/tools/`. Replace `<id>` (kebab-case),
`<Name>` (PascalCase), metadata, and build the UI + logic inside.

```astro
---
import type { ToolMetadata } from "../../lib/registry";

export const metadata: ToolMetadata = {
  id: "<id>",
  name: "<Display Name>",
  description: "<one line>",
  icon: "<iconify class>",
};
---

<div class="space-y-6">
  <!-- UI here. Prefix all element ids with "<id>-". -->
</div>

<script>
  function setup<Name>Tool() {
    // Logic here. Guard all getElementById lookups.
  }

  setup<Name>Tool();
  document.addEventListener('astro:page-load', setup<Name>Tool);
</script>
```

Notes: prefix all element `id`s with the tool id. All four `metadata` fields are required.
