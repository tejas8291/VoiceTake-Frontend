# Frontend contributor instructions

- Read docs/architecture.md before adding or moving source modules.
- Keep app composition in src/app, page views in src/pages, and feature code beside its feature in src/features.
- Shared code must not import app/pages/features. Keep HTTP transport separate from types and pure helpers.
- Use PascalCase for React components, use-prefixed names for hooks, and descriptive camelCase for other TypeScript modules.
- Preserve browser storage keys, project/take history, routes and existing UI unless the task explicitly changes them.
- Run npm run build and the relevant test scripts. For structural changes run all three existing test scripts.
- Do not commit environment files, credentials, node_modules, dist, databases, runtime audio or model files.
- Preserve unrelated work. Use a named branch and a descriptive, scoped commit; never change Git identity or reset/clean uncommitted work.
