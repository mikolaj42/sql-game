---
description: Run all content validators and report the result in plain Polish
---
Run these three commands from the project root and show whether each passed:

1. `python3 tools/validate_content.py`
2. `python3 tools/validate_career.py`
3. `python3 tools/validate_library.py`

Also check that every file the app loads (index.html script tags, career.js, library.js, config.js, tasks.js, exercises.js) is listed in the SHELL list of `sw.js`, and that the service worker VERSION was bumped if any shell file changed (compare with `git diff`).
Answer in Polish, briefly: what passed, what failed, what to fix.
