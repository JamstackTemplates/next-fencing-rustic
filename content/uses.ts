/** Stable query-string ID, display label and the chooser's visitor-facing prompt. */
export const uses = [
  { id: 'privacy', label: 'Privacy', question: 'Keep the street out' },
  { id: 'security', label: 'Security', question: 'Keep the yard locked' },
  { id: 'pool', label: 'Pool', question: 'Keep little ones out of the water' },
  { id: 'stock', label: 'Stock', question: 'Keep the sheep in' },
  { id: 'frontage', label: 'Frontage', question: 'Set the street line' },
] as const;

export type UseId = typeof uses[number]['id'];
