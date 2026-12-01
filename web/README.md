# PlatePlan Web

The Next.js frontend for PlatePlan (App Router, JavaScript, no Tailwind).

## Run it

The API in `../api` has to be running first (see the root README).

```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | What it's for | Default |
|---|---|---|
| API_ORIGIN | Where the Express API runs. Server components fetch from it, and next.config.mjs rewrites /api/* to it | http://localhost:4000 |

## Pages

| Page | Path |
|---|---|
| Meal plan list | /plans |
| Meal plan detail (add and remove foods, Canadian Nutrient File values) | /plans/[id] |
| Create a meal plan | /plans/new |
| Edit a meal plan | /plans/[id]/edit |
| Starred plans | /starred |

Shared state: `components/StarredPlansProvider.js` is a React Context that keeps the starred plan ids. The Star button on the list, the detail page and the Starred page all use it.
