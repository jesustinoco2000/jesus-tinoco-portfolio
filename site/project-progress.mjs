/** Owner-declared development estimates; unrelated to model accuracy or benchmarks. */
export const projectProgress = Object.freeze({ pistachio: 85, iam: null, terraform: null });

export function projectProgressCopy(locale) {
  return {
    es: { label: 'Avance del proyecto', unknownLabel: 'Por definir', note: 'Estimación del autor' },
    en: { label: 'Project progress', unknownLabel: 'To be defined', note: 'Author’s estimate' },
    de: { label: 'Projektfortschritt', unknownLabel: 'Noch offen', note: 'Eigene Einschätzung' },
  }[locale];
}
