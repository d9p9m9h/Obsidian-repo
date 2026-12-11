---
description: Convert an existing glossary (table, notes, or old YAML) into the new MY/EN glossary.yml format.
---

Convert the user's provided glossary (or file path) into valid `glossary.yml` YAML format:

1. Output entries under `terms:` with keys:
   - `en`: English term
   - `my`: Burmese translation (required ONLY when `handling: MY`)
   - `handling`: `MY` or `EN`
   - `note`: optional short note
2. Update any legacy "first occurrence only" rules to the new rule:
   - `MY` means ALWAYS write `my(en)` on **every** occurrence.
   - `EN` means keep English only.
3. Separate terms cleanly into:
   - Global web/dev terms -> `config/glossary.yml`
   - Course-specific terms -> `courses/<slug>/glossary.yml`
4. Ensure no duplicate `en` keys (case-insensitive) exist within the same file, and validate YAML syntax carefully.
