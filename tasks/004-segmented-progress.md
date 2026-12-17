# 004 — Shared segmented progress indicator

User request: a green segmented loading-style bar with the pistachio project at 85%, reused for projects, certifications and German study goals. Use the first reference's block structure with restrained green rather than neon glow.

The 85% is explicitly supplied by Jesús and represents his development estimate, not model accuracy or a measured system benchmark. `site/project-progress.mjs` stores the shared project value for the card and case. Unknown project/goal progress stays null, rendered as neutral empty segments and text with no indeterminate progressbar semantics.

German study-plan completion is separate from current/target CEFR level. No percentage is derived from A1–C2. Certification study completion does not assert an earned credential.

Owners: coordinator (data, integrations, unit checks), landing_build (component and CSS), browser_tests (integration/accessibility/screenshots), visual_design (independent review).

Acceptance: twenty decorative segments, seventeen fully filled at 85%, exact numeric accessibility values including 0/100/partial segments; ES/EN/DE; no JS required; no idle loading animation; mobile layout and contrast reviewed. Video remains pending the previous separate sharing permission.
