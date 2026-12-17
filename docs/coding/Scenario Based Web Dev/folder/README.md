# Scenario Based Web Development

A beginner-friendly course that teaches **concepts** and then tests them with **real interview scenarios**. Modules go from easy to hard, from HTML to full stack system design.

Every lesson follows the same template:

1. **Concept**: the idea explained simply
2. **Interview scenario**: the question as it is asked
3. **Common wrong answer**: and why it fails
4. **Strong answer**: what a senior developer would say
5. **Code example**: with comments (a "broken" and a "fixed" version where useful)
6. **Key takeaways**: what to remember
7. **Try it yourself**: a practice task

## Modules

| # | File | Topic | Level |
|---|---|---|---|
| 0 | `modules/00-how-the-web-works.md` | URL to pixels, HTTP, cookies, Network tab | Absolute beginner |
| 1 | `modules/01-html.md` | Semantics, input attributes (OTP), script loading, images, forms | Beginner |
| 2 | `modules/02-css.md` | Box model, centering, hiding elements, z-index, layout shift | Beginner |
| 3 | `modules/03-javascript-core.md` | parseInt vs Number, closures, this, event loop, debounce | Beginner+ |
| 4 | `modules/04-async-js-browser-apis.md` | Promises, AbortController, BroadcastChannel, storage, observers, workers | Intermediate |
| 5 | `modules/05-react.md` | State, useEffect loops, stale closures, race conditions, 10,000 rows | Intermediate |
| 6 | `modules/06-web-performance.md` | Core Web Vitals, code splitting, LCP, CLS, INP | Intermediate |
| 7 | `modules/07-security-auth.md` | XSS, token storage, CSRF, CORS | Intermediate |
| 8 | `modules/08-frontend-system-design.md` | Autocomplete, feed, optimistic UI, idempotency, retries | Intermediate+ |
| 9 | `modules/09-backend-databases.md` | REST, rate limiting, N+1, pagination, caching, scaling | Intermediate+ |
| 10 | `modules/10-capstone.md` | 20 mixed scenarios, cheat sheet, study plan | All |

## Instructions for the coding agent

The notes are already written. Your job is to turn the code examples into a clean, runnable code folder.

1. **Do not rewrite or shorten the notes.** You may fix typos or broken formatting.
2. **Extract the code:** every code block in `modules/*.md` that is preceded by an HTML comment of the form `<!-- file: path/to/file.ext -->` is a real file. Run:
   ```
   python3 tools/extract_code.py
   ```
   This creates `code/<module-folder>/<file>` for every marked block.
3. **Set up the environments** (no live demo website is needed, only code and notes):
   - **Plain browser files** (`.html`): open directly, or serve with `npx serve code/`.
   - **Node files** (`.js`, `.mjs` in modules 0, 3, 4, 7, 8, 9): need Node 18 or newer. For Express files run `npm init -y && npm install express bcryptjs` inside `code/`.
   - **React files** (`.jsx` in modules 5, 6, 8): create a Vite app (`npm create vite@latest react-lessons -- --template react`), install `react-router-dom` and `dompurify` if needed, and import the components into `App.jsx` to try them.
4. **Verify:** run every Node script that is runnable on its own and report any that fail. Files that only make sense in a browser or React project do not need to run in Node.
5. **Report back** with a short list: what ran successfully, what needs a browser/React project, and anything you changed.

### Content notes
- Numbers quoted from the reels (for example the Tinder load times and bundle budgets) are marked "as reported". Different sources may show slightly different figures. The concepts are what matter for the interview.
- The `localStorage` and cookie advice in Module 7 is about trade-offs, not a single correct answer. Keep it that way.

## How to use this course as a learner

- Read the **concept** first, then try to answer the **scenario** out loud **before** reading the strong answer.
- Type the code yourself rather than copy-pasting.
- Do the **Try it yourself** task at the end of each lesson.
- Use Module 10 for revision and mock interviews.
