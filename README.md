# Turner

Construction portfolio with sector filters, project details and a validated inquiry form.

[Live demo](https://zhusupekova.github.io/Turner/) · [Portfolio](https://sezim-zhusupekova.ai.studio/) · [Browser test](tests/preview.test.mjs) · [CI](https://github.com/zhusupekova/turner-construction/actions/workflows/verify.yml)

![Turner — portfolio preview](docs/preview.webp)

## Walkthrough

Open a project, explore its sector, then inspect the inquiry form. The public version validates locally and never sends lead data.

## Where to start

| Source | What to look for |
| --- | --- |
| [`src/components/ProjectsSection.tsx`](src/components/ProjectsSection.tsx) | Project selection and filtering |
| [`src/components/CareersContactSection.tsx`](src/components/CareersContactSection.tsx) | Field validation, error feedback and local confirmation |

## Run locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

## Verify

The smoke test opens the local app in Chrome at 1280 and 390 CSS pixels. It blocks external requests and checks the main interface and uncaught browser errors.

```sh
npm run typecheck
npm run build
npm test
```

---

Portfolio edition by [Sezim Zhusupekova](https://github.com/zhusupekova). Demo content and sample interactions only. Brand names belong to their respective owners.
