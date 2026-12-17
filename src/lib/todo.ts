// TODO handling for copy in src/data.
// Any text containing "TODO" still needs owner input.
// - In `npm run dev`, or when the env var PUBLIC_SHOW_TODOS=true (e.g. on a Netlify preview),
//   TODO text is shown so it can be reviewed.
// - In a normal production build it is hidden: the part from "TODO" onward is dropped,
//   and items that are only a TODO disappear.
export const showTodos = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_TODOS === 'true';

export const hasTodo = (s: string) => /TODO/.test(s);

/** Returns the text to render, or '' if nothing should render. */
export function t(s: string): string {
  if (!hasTodo(s) || showTodos) return s;
  return s.replace(/\s*\(?TODO[\s\S]*$/, '').trim();
}

/** Keep only list items that still have something to show. */
export const list = (items: string[]) => items.map(t).filter(Boolean);
