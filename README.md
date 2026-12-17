# Jesús Tinoco — Portfolio

A personal engineering portfolio connecting electronics, applied AI, IAM automation and cloud. Built as a lightweight, multilingual static website with a restrained glass navigation layer and progressive motion.

## Development

Node.js 22 LTS is recommended. Runtime dependencies: none.

```powershell
npm run check
npm run preview
```

Open http://localhost:8080. Source lives in `site/`; generated `site/dist/` is not committed. ES, EN and DE are built as separate documents, including content when JavaScript is disabled. Preview uses Python 3.

## Structure

- `site/`: content, templates, CSS, progressive interactions and build script.
- `scripts/`: build verification and verifier regression tests.
- `.github/workflows/`: pull request validation and Pages deployment.
- `.codex/agents/`: cloud, automation, portfolio and independent reviewer contracts.
- `docs/DESIGN.md`: visual direction, motion and accessibility decisions.
- `docs/PERFIL.md`: evidence and limits of professional content.
- `docs/ROADMAP.md`: proposed engineering projects.

## Branches and deployment

`main` is the integration branch. Use short-lived `feat/`, `fix/` and `docs/` branches and a pull request; no permanent development branch. The first landing is reviewed on `feat/landing-foundation`. See CONTRIBUTING.md.

GitHub Pages is configured for Actions deployment. Pushes to `main` build, verify and publish `site/dist`; only the deploy job has write permissions. Hosting uses the repository subpath, with relative assets and language navigation. No custom domain, backend, tracking or paid infrastructure.

## Working with agents

Open this repository folder in Codex and read AGENTS.md. The coordinator assigns scoped work to the four specialist roles, consolidates changes and requests independent review. Custom-role loading depends on the client version. Agent files do not create an autonomous service or separate permission boundary; model usage remains subject to your provider or plan.

## Content status

The featured pistachio project opens a dedicated ES/EN/DE case study under `/{locale}/projects/pistachio/`. It separates implemented code from future milestones instead of inventing an overall completion percentage. The repository link is explicitly labelled private.

The shared segmented indicator lives in `site/progress.mjs` and `site/progress.css`. The pistachio project's 85% is the owner's explicit development estimate, stored once in `site/project-progress.mjs` and reused by the card and case. Twenty segments provide exact full or partial coverage without client-side JavaScript. Unknown progress stays neutral with no numeric progress role. Study completion is recorded independently of earned credentials or CEFR proficiency. The current German learning target is A2.

Video configuration lives in `site/project-media.json`. Keep it disabled with a null ID until a specific Drive file is confirmed and authorized for public link access. Once verified, set `public: true` and its file ID. The player is created only after a click, with a direct Drive fallback; opening the page makes no video request. Never commit private file IDs just to stage an embed.

Hobbies are limited to declared interests in design, AI and automation. Edit the ordered `items` array in `site/goals.json` to record supported goal IDs and study percentages (0–100). The current four are German towards A2 (60), AB-620 (40), Terraform (70) and AWS Cloud Practitioner CLF-C02 (20). `null` means unknown and renders neutral segments without a numerical progress role. A study percentage does not represent exam success; language levels are not converted to percentages. Professional positioning is telecommunications engineering, without claiming a specialization in electronics.

Professional history is based on a December 2025 CV and is labelled accordingly. Current employment, certifications and project results must be reconfirmed before presenting them as current facts. Proposed labs are labelled as proposals. A German translation does not claim German proficiency. The pistachio illustration is a schematic, not a photograph of the hardware.
