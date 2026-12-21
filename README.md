# Dependency Night Watch

A compact Express API and React/Vite frontend for practicing dependency-update workflows. The API exposes health, greeting, and sample-task routes; the UI has a simple status button.

## Run it

```sh
npm install
npm run dev
npm test
npm outdated
```

Tests use Vitest, Supertest, and Testing Library. Package versions are intentionally pinned behind current releases for update-agent exercises. No credentials or API keys are needed.
