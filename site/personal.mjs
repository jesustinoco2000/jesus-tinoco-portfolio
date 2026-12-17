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
    pending: 'Progreso por actualizar',
    study: 'Plan de estudio',
    learningNote: 'Avances de estudio declarados por mí; no equivalen a certificaciones obtenidas.',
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
    pending: 'Progress to be updated',
    study: 'Study plan',
    learningNote: 'Self-reported study progress; it does not mean a certification has been earned.',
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
    pending: 'Fortschritt noch zu aktualisieren',
    study: 'Lernplan',
    learningNote: 'Selbst angegebener Lernfortschritt; keine bereits erworbene Zertifizierung.',
  },
};

/** Approved learning goals; titles distinguish study from achieved credentials. */
const goalCopy = {
  'german-a2': {
    es: [
      'Idioma · en aprendizaje',
      'Alemán · objetivo A2',
      'Avance del plan de estudio hacia el nivel A2.',
    ],
    en: ['Language · learning', 'German · A2 goal', 'Progress through the study plan towards A2.'],
    de: ['Sprache · im Aufbau', 'Deutsch · Ziel A2', 'Fortschritt im Lernplan auf dem Weg zu A2.'],
  },
  ab620: {
    es: [
      'Microsoft · certificación en preparación',
      'AI Agent Builder Associate · AB-620',
      'Preparación para desarrollar e integrar agentes de IA con Microsoft Copilot Studio.',
    ],
    en: [
      'Microsoft · certification preparation',
      'AI Agent Builder Associate · AB-620',
      'Preparing to build and integrate AI agents with Microsoft Copilot Studio.',
    ],
    de: [
      'Microsoft · Zertifizierungsvorbereitung',
      'AI Agent Builder Associate · AB-620',
      'Vorbereitung auf Entwicklung und Integration von KI-Agenten mit Microsoft Copilot Studio.',
    ],
  },
  terraform: {
    es: [
      'Tecnología · en aprendizaje',
      'Terraform',
      'Aprendizaje de infraestructura como código y entornos reproducibles.',
    ],
    en: [
      'Technology · learning',
      'Terraform',
      'Learning infrastructure as code and reproducible environments.',
    ],
    de: [
      'Technologie · im Aufbau',
      'Terraform',
      'Infrastruktur als Code und reproduzierbare Umgebungen erlernen.',
    ],
  },
  'aws-cloud-practitioner': {
    es: [
      'AWS · certificación en preparación',
      'AWS Certified Cloud Practitioner · CLF-C02',
      'Preparación en fundamentos cloud, servicios, seguridad y costes de AWS.',
    ],
    en: [
      'AWS · certification preparation',
      'AWS Certified Cloud Practitioner · CLF-C02',
      'Preparing in AWS cloud fundamentals, services, security and costs.',
    ],
    de: [
      'AWS · Zertifizierungsvorbereitung',
      'AWS Certified Cloud Practitioner · CLF-C02',
      'Vorbereitung auf AWS-Cloud-Grundlagen, Dienste, Sicherheit und Kosten.',
    ],
  },
};

/** Reject duplicates, unsupported goals and invalid percentages before publishing. */
export function validateGoals(goals) {
  if (!goals || !Array.isArray(goals.items))
    throw new TypeError('Learning goals must be an items array.');
  const ids = new Set();
  for (const item of goals.items) {
    if (!item || !Object.hasOwn(goalCopy, item.id) || ids.has(item.id)) {
      throw new TypeError('Learning goal IDs must be supported and unique.');
    }
    if (
      item.percent !== null &&
      (typeof item.percent !== 'number' ||
        !Number.isFinite(item.percent) ||
        item.percent < 0 ||
        item.percent > 100)
    ) {
      throw new TypeError('Study progress must be null or a finite number between 0 and 100.');
    }
    ids.add(item.id);
  }
}

export function personalLinks(locale) {
  const t = copy[locale];
  return `<div class="personal-links"><a class="text-link" href="#hobbies">${t.hobbies} ↗</a><a class="text-link" href="#goals">${t.goals} ↗</a></div>`;
}

export function renderPersonalSections(locale, goals) {
  validateGoals(goals);
  const t = copy[locale];
  const rows = goals.items
    .map(({ id, percent }) => {
      const [category, title, detail] = goalCopy[id][locale];
      const heading = title.replace(/· (AB-620|CLF-C02)/g, '<span class="goal-code">· $1</span>');
      const progress = renderProgress({
        value: percent,
        label: t.study,
        accessibleLabel: `${title} · ${t.study}`,
        unknownLabel: t.pending,
      });
      return `<article class="goal-item" data-goal-id="${id}" data-reveal><p class="eyebrow">${category}</p><h3>${heading}</h3><p>${detail}</p>${progress}</article>`;
    })
    .join('');
  return `
<section class="personal-section wrap" id="hobbies" aria-labelledby="hobbies-title">
  <div class="personal-heading"><p class="eyebrow">05 — ${t.hobbies}</p><h2 id="hobbies-title" data-reveal>${t.title}</h2><p>${t.intro}</p></div>
  <div class="hobby-grid">${t.interests.map(([title, detail], i) => `<article class="hobby-item" data-reveal><span class="project-index">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></article>`).join('')}</div>
</section>
<section class="goals-section wrap" id="goals" aria-labelledby="goals-title">
  <div class="personal-heading"><p class="eyebrow">06 — ${t.goals}</p><h2 id="goals-title" data-reveal>${t.goalTitle}</h2><p>${t.goalIntro}</p></div>
  <div class="goal-list">${rows}</div><p class="source-note goal-measure-note">${t.learningNote}</p>
</section>`;
}
