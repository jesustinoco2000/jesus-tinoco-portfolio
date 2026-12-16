# Working on this portfolio

Use short-lived branches from `main`: `feat/…`, `fix/…`, `docs/…`. Keep `main` deployable; open pull requests with validation evidence. A permanent development branch is unnecessary for this single-product project.

Use `npm run check` before committing. Preview with `npm run preview`. Review 360px mobile, desktop, keyboard navigation, reduced motion and all three languages. Automated checks supplement visual review; they do not prove full accessibility.

Keep content and translations separate from templates. Preserve progressive enhancement: content and links must work without JavaScript. Comments explain intent, constraints or non-obvious behavior rather than repeating the code. Each source module starts with a short responsibility header.

No secrets, enterprise IAM data, fabricated metrics or unverified professional claims. Glass effects belong to a small navigation layer and must retain an opaque fallback. Respect native scrolling and system motion preferences.

Deployment is explicit through the Pages workflow after review. Branch protections depend on repository/account capabilities; do not describe them as enabled unless verified remotely.
