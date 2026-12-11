---
applyTo: "courses/*/course.yml,courses/*/glossary.yml,config/glossary.yml"
---

When editing course or glossary YAML files:

1. Every glossary entry requires `en` and `handling: MY | EN`. Entries with `handling: MY` MUST include `my`.
2. In `course.yml`, keep `selectors.content` to the single main lesson container CSS selector and list noisy elements (`nav`, `footer`, quiz/feedback widgets) in `selectors.remove`.
3. After updating `course.yml` selectors, remind the user they can re-run `npm run convert -- --course <slug>` offline without re-scraping.
