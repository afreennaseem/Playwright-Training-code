# Playwright practice tests

| File | What it practices |
| --- | --- |
| `forms.spec.js` | Filling inputs, dropdowns, radios and checkboxes; validation messages; submit; data-driven tests |
| `api.spec.js` | The `request` fixture: GET/POST/PUT/DELETE, status codes, headers and JSON body assertions |

The tests run against a small local app in `practice-app/` (a form page and a `/api/users` API).
Playwright starts it automatically, so no internet is needed except for the one GitHub API example.

```bash
npm install
npx playwright install chromium   # first time only
npm test                           # run everything
npm run test:forms                 # only the form tests
npm run test:api                   # only the API tests
npx playwright test --ui           # interactive UI mode, great for learning
npm run report                     # open the HTML report
```
