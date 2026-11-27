import type { AstroComponentFactory } from "astro/runtime/server/index.js";

export interface ToolMetadata {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Tool extends ToolMetadata {
  Component: AstroComponentFactory;
}

interface ToolModule {
  metadata?: ToolMetadata;
  default: AstroComponentFactory;
}

const modules = import.meta.glob<ToolModule>("../components/tools/*.astro", { eager: true });

function isToolModule(mod: ToolModule, path: string): mod is Required<ToolModule> {
  if (!mod.metadata) {
    console.warn(`[tools] ${path} has no exported \`metadata\`, skipping.`);
    return false;
  }
  const { id, name, description, icon } = mod.metadata;
  if (!id || !name || !description || !icon) {
    console.warn(`[tools] ${path} has incomplete metadata (id, name, description, icon required), skipping.`);
    return false;
  }
  return true;
}

export const tools: Tool[] = Object.entries(modules)
  .filter((entry): entry is [string, Required<ToolModule>] => isToolModule(entry[1], entry[0]))
  .map(([, mod]) => ({
    ...mod.metadata,
    Component: mod.default,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export function getTool(id: string | undefined): Tool | undefined {
  return tools.find((tool) => tool.id === id);
}
