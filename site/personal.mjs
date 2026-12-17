import { renderProgress } from './progress.mjs';
/** Personal interests and goals: unknown progress is deliberately not a percentage. */
const copy = {
  es: {
    hobbies: 'Hobbies e intereses',
    title: 'También me mueve el diseño.',
    intro: 'La tecnología, la estética y las ganas de probar algo nuevo.',
    interests: [
      [
        'Diseño e interacción',
        'Interfaces simples, detalles cuidados y movimiento que se siente natural.',
      ],
      [
        'Explorar la IA',
        'Entender sus posibilidades y encontrar ideas que merezcan un experimento.',
      ],
      [
        'Crear y automatizar',
        'Conectar herramientas, probar prototipos y hacer más sencillo lo cotidiano.',
      ],
    ],
    goals: 'Objetivos',
    goalTitle: 'Seguir aprendiendo. Con dirección.',
    goalIntro: 'Un espacio para compartir lo que quiero aprender y cómo voy avanzando.',
    certification: 'Certificaciones cloud',
    azure: 'Azure Administrator · AZ-104',
    azureDetail: 'Preparación recogida en mi CV de 2025. Progreso actual por actualizar.',
    german: 'Alemán',
    germanDetail: 'Un objetivo de aprendizaje que quiero seguir paso a paso.',
    pending: 'Progreso por actualizar',
    study: 'Plan de estudio',
    current: 'Nivel actual',
    target: 'Nivel objetivo',
    unknown: 'Por definir',
    measure: 'Porcentaje del plan de estudio completado; no equivale a una certificación obtenida.',
  },
  en: {
    hobbies: 'Hobbies and interests',
    title: 'Design inspires me, too.',
    intro: 'Technology, aesthetics and the curiosity to try something new.',
    interests: [
      [
        'Design and interaction',
        'Simple interfaces, thoughtful details and movement that feels natural.',
      ],
      ['Exploring AI', 'Understanding its possibilities and finding ideas worth an experiment.'],
      [
        'Building and automating',
        'Connecting tools, trying prototypes and making everyday tasks simpler.',
      ],
    ],
    goals: 'Goals',
    goalTitle: 'Keep learning. With direction.',
    goalIntro: 'A place to share what I want to learn and how I am progressing.',
    certification: 'Cloud certifications',
    azure: 'Azure Administrator · AZ-104',
    azureDetail: 'Preparation recorded in my 2025 CV. Current progress needs updating.',
    german: 'German',
    germanDetail: 'A learning goal to work towards step by step.',
    pending: 'Progress to be updated',
    study: 'Study plan',
    current: 'Current level',
    target: 'Target level',
    unknown: 'To be defined',
    measure:
      'Percentage of the study plan completed; this does not mean the certification has been earned.',
  },
  de: {
    hobbies: 'Hobbys und Interessen',
    title: 'Auch Design inspiriert mich.',
    intro: 'Technologie, Ästhetik und die Neugier, Neues auszuprobieren.',
    interests: [
      [
        'Design und Interaktion',
        'Einfache Oberflächen, durchdachte Details und natürliche Bewegungen.',
      ],
      ['KI erkunden', 'Möglichkeiten verstehen und Ideen finden, die ein Experiment wert sind.'],
      [
        'Entwickeln und automatisieren',
        'Werkzeuge verbinden, Prototypen testen und den Alltag vereinfachen.',
      ],
    ],
    goals: 'Ziele',
    goalTitle: 'Weiterlernen. Mit Richtung.',
    goalIntro: 'Hier teile ich, was ich lernen möchte und wie ich vorankomme.',
    certification: 'Cloud-Zertifizierungen',
    azure: 'Azure Administrator · AZ-104',
    azureDetail: 'Vorbereitung laut Lebenslauf 2025. Aktueller Fortschritt noch zu aktualisieren.',
    german: 'Deutsch',
    germanDetail: 'Ein Lernziel, das ich Schritt für Schritt verfolgen möchte.',
    pending: 'Fortschritt noch zu aktualisieren',
    study: 'Lernplan',
    current: 'Aktuelles Niveau',
    target: 'Zielniveau',
    unknown: 'Noch offen',
    measure: 'Anteil des abgeschlossenen Lernplans; dies bedeutet keine erworbene Zertifizierung.',
  },
};

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );

/** Fail the build instead of publishing invalid or misleading progress data. */
export function validateGoals(goals) {
  const percent = goals.az104StudyPercent;
  if (percent !== null && (!Number.isFinite(percent) || percent < 0 || percent > 100)) {
    throw new Error('AZ-104 study progress must be null or a number between 0 and 100.');
  }
  const germanPercent = goals.germanStudyPercent ?? null;
  if (
    germanPercent !== null &&
    (!Number.isFinite(germanPercent) || germanPercent < 0 || germanPercent > 100)
  ) {
    throw new Error('German study progress must be null or a number between 0 and 100.');
  }
  for (const key of ['germanCurrent', 'germanTarget']) {
    if (goals[key] !== null && !['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(goals[key])) {
      throw new Error(`${key} must be null or a CEFR level.`);
    }
  }
}

export function personalLinks(locale) {
  const t = copy[locale];
  return `<div class="personal-links"><a class="text-link" href="#hobbies">${t.hobbies} ↗</a><a class="text-link" href="#goals">${t.goals} ↗</a></div>`;
}

export function renderPersonalSections(locale, goals) {
  validateGoals(goals);
  const t = copy[locale];
  const percent = goals.az104StudyPercent;
  const progress = renderProgress({ value: percent, label: t.study, unknownLabel: t.pending });
  const germanProgress = renderProgress({
    value: goals.germanStudyPercent ?? null,
    label: t.study,
    unknownLabel: t.pending,
  });
  return `
<section class="personal-section wrap" id="hobbies" aria-labelledby="hobbies-title">
  <div class="personal-heading"><p class="eyebrow">05 — ${t.hobbies}</p><h2 id="hobbies-title" data-reveal>${t.title}</h2><p>${t.intro}</p></div>
  <div class="hobby-grid">${t.interests.map(([title, detail], i) => `<article class="hobby-item" data-reveal><span class="project-index">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></article>`).join('')}</div>
</section>
<section class="goals-section wrap" id="goals" aria-labelledby="goals-title">
  <div class="personal-heading"><p class="eyebrow">06 — ${t.goals}</p><h2 id="goals-title" data-reveal>${t.goalTitle}</h2><p>${t.goalIntro}</p></div>
  <div class="goal-list"><article class="goal-item" data-reveal><p class="eyebrow">${t.certification}</p><h3>${t.azure}</h3><p>${percent === null ? t.azureDetail : t.measure}</p>${progress}</article>
  <article class="goal-item" data-reveal><p class="eyebrow">${t.goals}</p><h3>${t.german}</h3><p>${t.germanDetail}</p><dl class="goal-levels"><div><dt>${t.current}</dt><dd>${escape(goals.germanCurrent ?? t.unknown)}</dd></div><div><dt>${t.target}</dt><dd>${escape(goals.germanTarget ?? t.unknown)}</dd></div></dl>${germanProgress}</article></div>
</section>`;
}
