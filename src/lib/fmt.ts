/** Tiny template filler for copy strings: fmt("Film {i} z {n}", { i: 1, n: 6 }). */
export const fmt = (template: string, vars: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
