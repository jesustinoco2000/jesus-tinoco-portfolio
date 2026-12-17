import { renderProgress } from './progress.mjs';
import { projectProgress, projectProgressCopy } from './project-progress.mjs';
/** Pistachio case study: source-backed narrative, never inferred performance metrics. */
const text = {
  es: {
    title: 'Pistachio — De la imagen a la acción',
    description:
      'Un proyecto de visión artificial en Jetson: dataset Roboflow, entrenamiento en Colab y decisiones locales con YOLO.',
    skip: 'Saltar al contenido',
    back: 'Todos los proyectos',
    languages: 'Elegir idioma',
    eyebrow: 'Caso de estudio / Edge AI',
    heading: 'De la imagen\na la acción.',
    intro:
      'Distinguir un pistacho abierto de uno cerrado. Una pregunta pequeña que conecta datos, inteligencia artificial y un mecanismo físico.',
    tags: ['Visión artificial', 'NVIDIA Jetson Orin Nano', 'Python / YOLO'],
    objective: [
      '01 / El objetivo',
      'Una decisión que sale de la pantalla.',
      'Construir un sistema que capture imágenes, reconozca pistachos abiertos y cerrados y traduzca la predicción en una acción de clasificación. El entrenamiento sucede en Colab; la inferencia y el control se ejecutan localmente en la Jetson.',
    ],
    challenge: [
      '02 / El reto',
      'El modelo es solo una parte.',
      'La captura, el significado de las clases y la estabilidad de la decisión importan tanto como cargar unos pesos. El código separa esas responsabilidades para poder inspeccionarlas y ajustarlas sin confundir entrenamiento con ejecución.',
    ],
    flowLabel: '03 / Del dataset al dispositivo',
    flowTitle: 'Un recorrido, dos entornos.',
    steps: [
      [
        'Roboflow',
        'Dataset utilizado para entrenar la detección de pistachos abiertos y cerrados.',
      ],
      ['Google Colab', 'Entrenamiento de los modelos en un entorno separado de la Jetson.'],
      ['Pesos .pt', 'Traspaso manual del modelo seleccionado a model/best.pt.'],
      ['Jetson + cámara', 'El runtime implementa la captura CSI mediante GStreamer y OpenCV.'],
      [
        'YOLO + suavizado',
        'Predicción y filtrado por región; una decisión estabilizada entre fotogramas.',
      ],
      [
        'Servo',
        'El control del actuador recibe la decisión. Su respuesta física necesita validación documentada.',
      ],
    ],
    flowNote: 'Entrenamiento fuera del dispositivo; inferencia y control locales.',
    decisionsLabel: '04 / Decisiones de ingeniería',
    decisionsTitle: 'Separar para entender.',
    decisions: [
      [
        'Entrenar fuera. Decidir dentro.',
        'El runtime no se conecta a Roboflow ni a Colab. Los pesos se transfieren manualmente y la inferencia permanece en el dispositivo.',
      ],
      [
        'No actuar por un único fotograma.',
        'La lógica temporal estabiliza las predicciones antes de cambiar el estado del servo. Las pruebas sin hardware cubren esa lógica de decisión.',
      ],
      [
        'Conservar ejemplos para aprender.',
        'Capturas manuales y activadas por predicción permiten revisar nuevos casos. La selección y el reentrenamiento siguen siendo manuales.',
      ],
    ],
    statusLabel: '05 / Estado del proyecto',
    statusTitle: 'Lo que hay. Lo que viene.',
    implemented: 'Implementado en código',
    pending: 'Pendiente de documentar y validar',
    done: [
      'Captura, detector, decisión, servo y almacenamiento en módulos separados.',
      'Runtime YOLO .pt con configuración centralizada.',
      'Suavizado temporal y pruebas de decisión sin hardware.',
      'Vista local y streaming Flask opcional.',
    ],
    todo: [
      'Evaluación del modelo con dataset, métricas y errores por clase registrados.',
      'Notebook de Colab, versión del dataset y parámetros por experimento.',
      'Validación física de cámara, calibración y respuesta del servo.',
      'Integración de cinta y sensor IR en el runtime.',
    ],
    statusNote:
      'Este caso se basa en revisión de código y documentación. No presenta precisión, FPS o latencia como resultados medidos. TensorRT es una utilidad experimental; el runtime activo utiliza .pt.',
    demoLabel: '06 / Demostración',
    demoTitle: 'Ver el sistema en movimiento.',
    placeholder: 'Demostración por incorporar.',
    placeholderBody: 'La demostración del prototipo se incorporará próximamente.',
    demoNote: 'Grabación de la interfaz del prototipo; no constituye una evaluación de precisión.',
    load: 'Cargar vídeo de Google Drive',
    ready: 'Reproductor solicitado. Si no aparece, abre el vídeo directamente en Drive.',
    videoTitle: 'Demostración del clasificador de pistachos',
    videoLink: 'Abrir vídeo en Drive',
    noScript: 'Para ver el vídeo sin JavaScript, utiliza el enlace directo a Drive.',
    consent:
      'Al pulsar, se carga el reproductor externo de Google Drive. Antes de ese momento no se realiza ninguna solicitud al vídeo.',
    lessonsLabel: '07 / Aprendizajes y próximos pasos',
    lessonsTitle: 'Hacer visible lo que falta.',
    lessons:
      'El siguiente avance es mejorar la evidencia: registrar el dataset y cada entrenamiento, verificar las clases reales del modelo y medir el comportamiento completo en la Jetson. La compatibilidad del entorno y la calibración del actuador también forman parte del sistema.',
    next: 'El objetivo no es añadir otra tecnología: es convertir un prototipo comprensible en un experimento reproducible.',
    repoLabel: 'Código y acceso',
    repoTitle: 'El trabajo continúa en el repositorio.',
    restricted:
      'Repositorio privado. El acceso está restringido y el enlace puede requerir autorización.',
    repoAction: 'Abrir repositorio',
    contact: 'Contactar con Jesús',
    footer: 'Del dispositivo a la nube.',
  },
  en: {
    title: 'Pistachio — From image to action',
    description:
      'An edge computer-vision project on Jetson: Roboflow data, Colab training and local YOLO decisions.',
    skip: 'Skip to content',
    back: 'All projects',
    languages: 'Choose language',
    eyebrow: 'Case study / Edge AI',
    heading: 'From image\nto action.',
    intro:
      'Telling an open pistachio from a closed one. A small question connecting data, artificial intelligence and a physical mechanism.',
    tags: ['Computer vision', 'NVIDIA Jetson Orin Nano', 'Python / YOLO'],
    objective: [
      '01 / The objective',
      'A decision beyond the screen.',
      'Build a system that captures images, recognizes open and closed pistachios and turns predictions into a sorting action. Training happens in Colab; inference and control run locally on the Jetson.',
    ],
    challenge: [
      '02 / The challenge',
      'The model is only one part.',
      'Capture, class mapping and stable decisions matter as much as loading weights. The code separates these responsibilities so they can be inspected and adjusted without confusing training with deployment.',
    ],
    flowLabel: '03 / From dataset to device',
    flowTitle: 'One journey, two environments.',
    steps: [
      ['Roboflow', 'Dataset used to train open and closed pistachio detection.'],
      ['Google Colab', 'Model training in an environment separate from the Jetson.'],
      ['.pt weights', 'Manual transfer of the selected model to model/best.pt.'],
      ['Jetson + camera', 'The runtime implements CSI capture through GStreamer and OpenCV.'],
      ['YOLO + smoothing', 'Prediction and region filtering; a decision stabilized across frames.'],
      [
        'Servo',
        'Actuator control receives the decision. Physical response needs documented validation.',
      ],
    ],
    flowNote: 'Training off-device; local inference and control.',
    decisionsLabel: '04 / Engineering decisions',
    decisionsTitle: 'Separate to understand.',
    decisions: [
      [
        'Train elsewhere. Decide locally.',
        'The runtime does not connect to Roboflow or Colab. Weights are transferred manually and inference stays on the device.',
      ],
      [
        'Do not act on a single frame.',
        'Temporal logic stabilizes predictions before changing the servo state. Hardware-free tests cover that decision logic.',
      ],
      [
        'Keep examples for learning.',
        'Manual and prediction-triggered captures support reviewing new cases. Selection and retraining remain manual.',
      ],
    ],
    statusLabel: '05 / Project status',
    statusTitle: 'What exists. What comes next.',
    implemented: 'Implemented in code',
    pending: 'To document and validate',
    done: [
      'Separate modules for capture, detection, decisions, servo and storage.',
      'YOLO .pt runtime with centralized configuration.',
      'Temporal smoothing and hardware-free decision tests.',
      'Local preview and optional Flask streaming.',
    ],
    todo: [
      'Model evaluation with recorded dataset, metrics and class-specific errors.',
      'Colab notebook, dataset version and settings for each experiment.',
      'Physical camera validation, calibration and servo response.',
      'Conveyor and IR sensor integration in the runtime.',
    ],
    statusNote:
      'This case study is based on code and documentation review. Accuracy, FPS and latency are not presented as measured results. TensorRT is an experimental utility; the active runtime uses .pt.',
    demoLabel: '06 / Demonstration',
    demoTitle: 'See the system in motion.',
    placeholder: 'Demonstration coming later.',
    placeholderBody: 'A demonstration of the prototype will be added soon.',
    demoNote: 'A recording of the prototype interface; not an accuracy evaluation.',
    load: 'Load Google Drive video',
    ready: 'Player requested. If it does not appear, open the video directly in Drive.',
    videoTitle: 'Pistachio classifier demonstration',
    videoLink: 'Open video in Drive',
    noScript: 'To watch without JavaScript, use the direct Drive link.',
    consent:
      'Clicking loads the external Google Drive player. No video request is made before that.',
    lessonsLabel: '07 / Lessons and next steps',
    lessonsTitle: 'Make the gaps visible.',
    lessons:
      'The next step is stronger evidence: record the dataset and each training run, verify the model’s actual classes and measure end-to-end behavior on the Jetson. Environment compatibility and actuator calibration are also parts of the system.',
    next: 'The goal is not another technology: it is turning an understandable prototype into a reproducible experiment.',
    repoLabel: 'Code and access',
    repoTitle: 'Work continues in the repository.',
    restricted: 'Private repository. Access is restricted and the link may require authorization.',
    repoAction: 'Open repository',
    contact: 'Contact Jesús',
    footer: 'From device to cloud.',
  },
  de: {
    title: 'Pistachio — Vom Bild zur Aktion',
    description:
      'Bildverarbeitung auf der Jetson: Roboflow-Daten, Training in Colab und lokale Entscheidungen mit YOLO.',
    skip: 'Zum Inhalt springen',
    back: 'Alle Projekte',
    languages: 'Sprache wählen',
    eyebrow: 'Fallstudie / Edge-KI',
    heading: 'Vom Bild\nzur Aktion.',
    intro:
      'Offene und geschlossene Pistazien unterscheiden. Eine kleine Frage verbindet Daten, künstliche Intelligenz und einen physischen Mechanismus.',
    tags: ['Bildverarbeitung', 'NVIDIA Jetson Orin Nano', 'Python / YOLO'],
    objective: [
      '01 / Das Ziel',
      'Eine Entscheidung außerhalb des Bildschirms.',
      'Ein System entwickeln, das Bilder erfasst, offene und geschlossene Pistazien erkennt und die Vorhersage in eine Sortieraktion umsetzt. Das Training erfolgt in Colab; Inferenz und Steuerung laufen lokal auf der Jetson.',
    ],
    challenge: [
      '02 / Die Herausforderung',
      'Das Modell ist nur ein Teil.',
      'Bilderfassung, Klassenzuordnung und stabile Entscheidungen sind ebenso wichtig wie das Laden von Gewichten. Der Code trennt diese Aufgaben, damit sie geprüft und angepasst werden können, ohne Training und Ausführung zu verwechseln.',
    ],
    flowLabel: '03 / Vom Datensatz zum Gerät',
    flowTitle: 'Ein Weg, zwei Umgebungen.',
    steps: [
      ['Roboflow', 'Datensatz zum Trainieren der Erkennung offener und geschlossener Pistazien.'],
      ['Google Colab', 'Modelltraining in einer von der Jetson getrennten Umgebung.'],
      ['.pt-Gewichte', 'Manuelle Übertragung des ausgewählten Modells nach model/best.pt.'],
      ['Jetson + Kamera', 'Der Runtime-Code implementiert CSI-Aufnahmen mit GStreamer und OpenCV.'],
      [
        'YOLO + Glättung',
        'Vorhersage und Regionsfilterung; eine über mehrere Bilder stabilisierte Entscheidung.',
      ],
      [
        'Servo',
        'Die Aktorsteuerung erhält die Entscheidung. Die physische Reaktion muss dokumentiert validiert werden.',
      ],
    ],
    flowNote: 'Training außerhalb des Geräts; lokale Inferenz und Steuerung.',
    decisionsLabel: '04 / Technische Entscheidungen',
    decisionsTitle: 'Trennen, um zu verstehen.',
    decisions: [
      [
        'Extern trainieren. Lokal entscheiden.',
        'Die Runtime verbindet sich nicht mit Roboflow oder Colab. Die Gewichte werden manuell übertragen; die Inferenz bleibt auf dem Gerät.',
      ],
      [
        'Nicht auf ein einzelnes Bild reagieren.',
        'Zeitliche Logik stabilisiert Vorhersagen, bevor der Servozustand wechselt. Tests ohne Hardware prüfen diese Entscheidungslogik.',
      ],
      [
        'Beispiele zum Lernen aufbewahren.',
        'Manuelle und durch Vorhersagen ausgelöste Aufnahmen ermöglichen die Prüfung neuer Fälle. Auswahl und erneutes Training bleiben manuell.',
      ],
    ],
    statusLabel: '05 / Projektstatus',
    statusTitle: 'Was da ist. Was noch kommt.',
    implemented: 'Im Code implementiert',
    pending: 'Noch zu dokumentieren und zu validieren',
    done: [
      'Getrennte Module für Aufnahme, Erkennung, Entscheidung, Servo und Speicherung.',
      'YOLO-.pt-Runtime mit zentraler Konfiguration.',
      'Zeitliche Glättung und Entscheidungstests ohne Hardware.',
      'Lokale Vorschau und optionales Flask-Streaming.',
    ],
    todo: [
      'Modellevaluation mit dokumentierten Daten, Metriken und Fehlern je Klasse.',
      'Colab-Notebook, Datensatzversion und Einstellungen je Experiment.',
      'Physische Kameravalidierung, Kalibrierung und Servoreaktion.',
      'Integration von Förderband und IR-Sensor in die Runtime.',
    ],
    statusNote:
      'Diese Fallstudie basiert auf Code- und Dokumentationsprüfung. Genauigkeit, FPS und Latenz werden nicht als gemessene Ergebnisse dargestellt. TensorRT ist experimentell; die aktive Runtime verwendet .pt.',
    demoLabel: '06 / Demonstration',
    demoTitle: 'Das System in Bewegung sehen.',
    placeholder: 'Demonstration folgt später.',
    placeholderBody: 'Eine Demonstration des Prototyps folgt in Kürze.',
    demoNote: 'Aufzeichnung der Prototyp-Oberfläche; keine Genauigkeitsevaluation.',
    load: 'Google-Drive-Video laden',
    ready: 'Player angefordert. Falls er nicht erscheint, öffnen Sie das Video direkt in Drive.',
    videoTitle: 'Demonstration des Pistazienklassifikators',
    videoLink: 'Video in Drive öffnen',
    noScript: 'Um das Video ohne JavaScript anzusehen, verwenden Sie den direkten Drive-Link.',
    consent: 'Ein Klick lädt den externen Google-Drive-Player. Vorher erfolgt keine Videoanfrage.',
    lessonsLabel: '07 / Erkenntnisse und nächste Schritte',
    lessonsTitle: 'Die Lücken sichtbar machen.',
    lessons:
      'Der nächste Schritt ist eine bessere Dokumentation: Datensatz und Trainingsläufe erfassen, die tatsächlichen Modellklassen prüfen und das Gesamtsystem auf der Jetson messen. Kompatibilität der Umgebung und Aktorkalibrierung gehören ebenfalls dazu.',
    next: 'Das Ziel ist keine weitere Technologie, sondern ein nachvollziehbarer Prototyp als reproduzierbares Experiment.',
    repoLabel: 'Code und Zugriff',
    repoTitle: 'Die Arbeit geht im Repository weiter.',
    restricted:
      'Privates Repository. Der Zugriff ist eingeschränkt; der Link kann eine Berechtigung erfordern.',
    repoAction: 'Repository öffnen',
    contact: 'Jesús kontaktieren',
    footer: 'Vom Gerät in die Cloud.',
  },
};

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const repository = 'https://github.com/jesustinoco2000/AI_PISTACHIO_CLASSIFIER';

/** Private media is discarded before rendering; no private ID enters HTML or errors. */
export function validateMedia(media = { driveFileId: null, public: false }) {
  if (!media || typeof media.public !== 'boolean')
    throw new Error('Media visibility must be explicitly configured.');
  if (!media.public) return { driveFileId: null, public: false };
  if (typeof media.driveFileId !== 'string' || !/^[A-Za-z0-9_-]{10,100}$/.test(media.driveFileId)) {
    throw new Error('A valid public Drive file ID is required for the video player.');
  }
  return { driveFileId: media.driveFileId, public: true };
}

export function caseSummary(locale) {
  const t = text[locale];
  if (!t) throw new Error('Unsupported case-study locale.');
  return { title: t.title, description: t.description };
}

/** Complete document; player is created by case.js only after explicit activation. */
export function renderCaseStudy(locale, profile, media = { driveFileId: null, public: false }) {
  const t = text[locale];
  if (!t) throw new Error('Unsupported case-study locale.');
  const publicMedia = validateMedia(media);
  const section = ([label, title, body]) =>
    `<section class="case-section case-split wrap"><p class="eyebrow">${label}</p><div><h2>${title}</h2><p>${body}</p></div></section>`;
  const demo = publicMedia.public
    ? `<button class="button primary" type="button" data-load-video data-video-id="${escape(publicMedia.driveFileId)}" data-video-title="${t.videoTitle}" data-video-ready="${t.ready}" aria-describedby="demo-status" hidden>${t.load} <span aria-hidden="true">↗</span></button><p id="demo-status" role="status" aria-live="polite">${t.consent}</p><a class="text-link demo-direct" href="https://drive.google.com/file/d/${escape(publicMedia.driveFileId)}/view">${t.videoLink} <span aria-hidden="true">↗</span></a><noscript><p class="case-note">${t.noScript}</p></noscript><figcaption class="case-note">${t.demoNote}</figcaption>`
    : `<div class="demo-placeholder"><span aria-hidden="true">↗</span><h3>${t.placeholder}</h3><p id="demo-status" role="status" aria-live="polite">${t.placeholderBody}</p></div>`;
  return `<!doctype html>
<html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escape(t.title)} — Jesús Tinoco</title><meta name="description" content="${escape(t.description)}"><meta property="og:title" content="${escape(t.title)}"><meta property="og:description" content="${escape(t.description)}"><meta property="og:type" content="article">${['es', 'en', 'de'].map((l) => `<link rel="alternate" hreflang="${l}" href="../../../${l}/projects/pistachio/">`).join('')}<link rel="alternate" hreflang="x-default" href="../../../es/projects/pistachio/"><link rel="icon" href="../../../assets/signal.svg" type="image/svg+xml"><link rel="stylesheet" href="../../../assets/style.css"><link rel="stylesheet" href="../../../assets/case-study.css"><link rel="stylesheet" href="../../../assets/progress.css"><script src="../../../assets/case.js" defer></script></head>
<body class="case-page" id="top"><a class="skip-link" href="#main">${t.skip}</a><header class="header case-header"><a class="case-back" href="../../#projects"><span aria-hidden="true">←</span> ${t.back}</a><a class="case-brand" href="../../">Jesús Tinoco</a><nav class="languages" aria-label="${t.languages}">${['es', 'en', 'de'].map((l) => `<a href="../../../${l}/projects/pistachio/" lang="${l}" hreflang="${l}" ${l === locale ? 'aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('')}</nav></header>
<main id="main"><section class="case-hero wrap"><div><p class="eyebrow">${t.eyebrow}</p><h1>${t.heading.split('\n').map(escape).join('<br>')}</h1><p class="case-intro">${t.intro}</p><ul class="case-tags">${t.tags.map((s) => `<li>${s}</li>`).join('')}</ul><div class="project-progress">${renderProgress({ value: projectProgress.pistachio, ...projectProgressCopy(locale) })}</div></div><div class="case-hero-art" aria-hidden="true"><img src="../../../assets/signal.svg" width="640" height="640" alt=""></div></section>
${section(t.objective)}${section(t.challenge)}
<section class="case-section wrap"><p class="eyebrow">${t.flowLabel}</p><h2>${t.flowTitle}</h2><ol class="case-flow">${t.steps.map(([title, detail], i) => `<li><span class="case-step">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></li>`).join('')}</ol><p class="case-note">${t.flowNote}</p></section>
<section class="case-section wrap"><p class="eyebrow">${t.decisionsLabel}</p><h2>${t.decisionsTitle}</h2><div class="case-decisions">${t.decisions.map(([title, body]) => `<article><h3>${title}</h3><p>${body}</p></article>`).join('')}</div></section>
<section class="case-status-section"><div class="wrap"><p class="eyebrow">${t.statusLabel}</p><h2>${t.statusTitle}</h2><div class="case-status-grid"><div><h3>${t.implemented}</h3><ul>${t.done.map((s) => `<li>${s}</li>`).join('')}</ul></div><div><h3>${t.pending}</h3><ul>${t.todo.map((s) => `<li>${s}</li>`).join('')}</ul></div></div><p class="case-note">${t.statusNote}</p></div></section>
<section class="case-section wrap" id="demo"><p class="eyebrow">${t.demoLabel}</p><h2>${t.demoTitle}</h2><figure class="demo-player">${demo}</figure></section>
<section class="case-section case-lessons wrap"><p class="eyebrow">${t.lessonsLabel}</p><h2>${t.lessonsTitle}</h2><p>${t.lessons}</p><p>${t.next}</p></section>
<section class="case-section case-repository wrap"><p class="eyebrow">${t.repoLabel}</p><h2>${t.repoTitle}</h2><p>${t.restricted}</p><div class="case-actions"><a class="button primary" href="${repository}">${t.repoAction} <span aria-hidden="true">↗</span></a><a class="text-link" href="mailto:${escape(profile.email)}">${t.contact} <span aria-hidden="true">↗</span></a></div></section></main><footer class="footer wrap"><span>© ${new Date().getUTCFullYear()} Jesús Tinoco</span><span>${t.footer}</span><a href="../../#projects">${t.back} <span aria-hidden="true">↑</span></a></footer></body></html>`;
}
