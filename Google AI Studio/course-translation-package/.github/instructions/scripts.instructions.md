---
applyTo: "scripts/**/*.ts"
---

- Node 20+ ESM TypeScript (`"module": "NodeNext"`): always use `.js` extensions on relative imports.
- Keep `tsconfig.json` strict (`npm run typecheck` must pass with 0 errors).
- Deterministic scripts should fail loudly on invalid config/args and preserve chapter progress by saving `manifest.json` cleanly.
