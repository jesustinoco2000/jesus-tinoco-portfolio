# Motion and personal content — 17/12/2026

The hero illustration follows native scrolling by up to 18px and 1.4 degrees on fine-pointer desktop devices. The signal line develops through the statement section. Text remains visible from the first render; optional one-time reveals use transform and opacity.

A single requestAnimationFrame is scheduled per scroll/resize/visibility input, not a continuous loop. IntersectionObserver avoids off-screen layout reads. Page hiding stops work; pagehide cleans up handlers and pageshow restarts for back/forward cache navigation. Changing reduced-motion while the page is open cancels reveals and removes decorative transforms. Touch/mobile keeps the artwork static.

Glass remains limited to the navigation and illustration caption. Native scrolling, lightweight local SVG/CSS, no additional runtime dependencies.

Personal content lives in site/personal.mjs, with goals data in site/goals.json. Unknown values stay null and are not represented as zero or an indeterminate loading bar. Numeric study completion and CEFR language levels are distinct measures. Hobbies use declared interests, pending further personal details from Jesús.
