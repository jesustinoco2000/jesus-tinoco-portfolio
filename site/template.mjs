import { renderProgress } from './progress.mjs';
import { projectProgress, projectProgressCopy } from './project-progress.mjs';
import { personalLinks, renderPersonalSections } from './personal.mjs';
/** Semantic page template. Dynamic profile values are escaped at the boundary. */
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const arrow = '<span aria-hidden="true">↗</span>';
export function renderPage(locale, t, p, goals) {
  const sections = ['projects', 'journey', 'about'];
  const progressCopy = projectProgressCopy(locale);
  return `<!doctype html>
<html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:type" content="website"><meta property="og:locale" content="${{ es: 'es_ES', en: 'en_GB', de: 'de_DE' }[locale]}">${['es', 'en', 'de'].map((l) => `<link rel="alternate" hreflang="${l}" href="../${l}/">`).join('')}<link rel="alternate" hreflang="x-default" href="../es/"><link rel="icon" href="../assets/signal.svg" type="image/svg+xml"><link rel="stylesheet" href="../assets/style.css"><link rel="stylesheet" href="../assets/progress.css"><script src="../assets/interactions.js" defer></script></head>
<body id="top"><a class="skip-link" href="#main">${t.skip}</a>
<header class="header"><a class="brand" href="#top" aria-label="j.t — Jesús Tinoco">j<span class="brand-dot">.</span>t</a><nav aria-label="${t.navigation}">${t.nav.map((n, i) => `<a href="#${sections[i]}">${n}</a>`).join('')}</nav><div class="header-end"><div class="languages" role="group" aria-label="${t.languages}">${['es', 'en', 'de'].map((l) => `<a href="../${l}/" lang="${l}" hreflang="${l}" ${l === locale ? 'aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('')}</div><a class="contact-link" href="#contact">${t.contact} ${arrow}</a></div></header>
<main id="main"><section class="hero wrap" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow"><span class="status-dot" aria-hidden="true"></span>${t.label}</p><h1 id="hero-title">${t.hero[0]}<br><span>${t.hero[1]}</span></h1><p class="hero-intro">${t.intro}</p><a class="button primary" href="#projects">${t.cta}<span aria-hidden="true">↓</span></a></div>
<figure class="hero-art" role="img" aria-label="${t.visual}"><div class="art-halo" aria-hidden="true"></div><img src="../assets/signal.svg" width="640" height="640" alt="" fetchpriority="high"><figcaption class="glass-caption"><span class="status-dot" aria-hidden="true"></span>Jesús Tinoco <span aria-hidden="true">/</span> ${t.label.split(' · ')[0]}</figcaption></figure><div class="hero-bottom"><span>Jesús Tinoco Álvarez</span><a href="#approach">${t.scroll}<span aria-hidden="true">↓</span></a></div></section>
<section class="statement wrap" id="approach" aria-labelledby="statement-title"><p class="eyebrow">01 — ${t.label}</p><h2 id="statement-title" data-reveal>${t.statement}</h2><p data-reveal>${t.statementBody}</p><div class="signal-stages" aria-hidden="true">${t.stages.map((s) => `<span>${s}</span>`).join('')}</div></section>
<section class="projects wrap" id="projects" aria-labelledby="work-title"><div class="section-heading"><div><p class="eyebrow">02 — ${t.work}</p><h2 id="work-title" data-reveal>${t.workIntro}</h2></div><p>${t.workBody}</p></div>
<article class="featured" data-reveal><div class="project-visual" aria-hidden="true"><div class="camera-topline"><span>EDGE / 001</span><span class="frame-corner">＋</span></div><div class="pistachio"><div class="shell shell-left"></div><div class="shell shell-right"></div><div class="kernel"></div></div><div class="scan-bracket"></div><div class="detection"><span class="status-dot"></span>Jetson Orin Nano</div><div class="camera-bottomline"><span>CAMERA → MODEL → ACTION</span><span>01</span></div></div><div class="featured-copy"><p class="project-label">${t.projectLabels[0]}</p><h3>${t.projects[0][0]}</h3><p class="project-subtitle">${t.projects[0][1]}</p><p>${t.projects[0][2]}</p><p class="tech">${t.projects[0][3]}</p><div class="project-progress">${renderProgress({ value: projectProgress.pistachio, ...progressCopy })}</div><a class="text-link" href="./projects/pistachio/">${t.projects[0][4]} ${arrow}</a><p class="source-note">${t.projectNote}</p></div></article>
<div class="project-list">${t.projects
    .slice(1)
    .map(
      (c, i) =>
        `<article class="project-row" data-reveal><span class="project-index">0${i + 2}</span><div><p class="project-label">${t.projectLabels[i + 1]}</p><h3>${c[0]}</h3><p class="project-subtitle">${c[1]}</p><p>${c[2]}</p><p class="tech">${c[3]}</p><div class="project-progress">${renderProgress({ value: [projectProgress.iam, projectProgress.terraform][i], ...progressCopy, note: '' })}</div></div><span class="project-state">${c[4]}<span aria-hidden="true">↘</span></span></article>`,
    )
    .join('')}</div></section>
<section class="journey" id="journey" aria-labelledby="journey-title"><div class="wrap"><p class="eyebrow">03 — ${t.journey}</p><div class="section-heading"><h2 id="journey-title" data-reveal>${t.journeyTitle}</h2><p class="source-note">${t.source}</p></div><ol class="timeline">${t.career.map((c) => `<li data-reveal><span class="date">${c[0]}</span><div><h3>${c[1]}</h3><p class="role">${c[2]}</p><p>${c[3]}</p></div></li>`).join('')}</ol><div class="career-notes"><p>${t.footnote}</p><p>${t.credentials}</p></div></div></section>
<section class="about wrap" id="about" aria-labelledby="about-title"><div><p class="eyebrow">04 — ${t.about}</p><h2 id="about-title" data-reveal>${t.aboutTitle}</h2></div><div class="about-copy"><p class="large-copy">${t.aboutBody}</p><p>${t.aboutEnd}</p><ol class="principles">${t.principles.map((s, i) => `<li><span>0${i + 1}</span>${s}</li>`).join('')}</ol>${personalLinks(locale)}</div></section>
${renderPersonalSections(locale, goals)}
<section class="contact wrap" id="contact" aria-labelledby="contact-title"><p class="eyebrow">07 — ${t.contactLabel}</p><h2 id="contact-title" data-reveal>${t.contactTitle}</h2><p>${t.contactBody}</p><a class="button primary" href="mailto:${esc(p.email)}">${t.email} ${arrow}</a><div class="contact-socials"><a href="${esc(p.linkedin)}">LinkedIn ${arrow}</a><a href="${esc(p.github)}">GitHub ${arrow}</a></div></section></main>
<footer class="footer wrap"><span>© ${new Date().getUTCFullYear()} Jesús Tinoco</span><span>${t.footer}</span><a href="#top">${t.back} <span aria-hidden="true">↑</span></a></footer></body></html>`;
}
