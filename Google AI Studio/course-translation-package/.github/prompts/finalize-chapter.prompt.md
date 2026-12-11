---
description: Run strict validation on 03-reviewed, promote chapter status to approved, and optionally export to Obsidian.
---

Finalize `<course-slug>` chapter `<chapter-id>`:

1. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed --strict`.
2. If there are errors (or warnings user wants resolved first), list them clearly and stop before approving.
3. Once clean (or warnings acknowledged by user), run:
   `npm run finalize -- --course <slug> --chapter <id> --stage approved`
   (if the user specified an Obsidian vault folder, add `--export <dir>`).
4. Run `npm run status -- --course <slug>` and display the updated progress table.
