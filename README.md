# PlatePlan

A meal planner for students that adds up calories, protein, carbs and fat using Health Canada's Canadian Nutrient File.

CPAN 212, Term Project. Group: solo (no group number)

| Member | GitHub |
|---|---|
| Tyler Lewis | [@BulletTRL](https://github.com/BulletTRL) |

The proposal is in [docs/proposal.md](docs/proposal.md).

## Folders

- `api/` Express API (from M2). How to run it, its environment variables, endpoints and curl tests are in [api/README.md](api/README.md)
- `web/` Next.js app (from M3). More details in [web/README.md](web/README.md)
- `docs/` proposal and wireframes

## Run both apps

You need Node 24. Use two terminals.

Terminal 1, the API:

```bash
cd api
npm install
cp .env.example .env
npm run dev
```

The API runs at http://localhost:4000. Its variables (PORT, CNF_API_BASE_URL, CNF_TIMEOUT_MS, CNF_CACHE_TTL_MS) are explained in api/README.md.

Terminal 2, the website:

```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The only variable is API_ORIGIN (default http://localhost:4000), the address of the API. The browser calls /api/... on the Next.js server, which forwards it to the API.

## AI use

I used Claude (an AI assistant) during M1 to help brainstorm app ideas, test which free nutrition APIs worked, and help draft and check the proposal and wireframes against the rubric. I went through all of it, checked the API request myself, and made the final decisions on the app.

M2-M4 Googles ai was used when researching and brainstorming the idea, and AI assisted writing tools through google docs for drafting the proposal, aswell as googles automated AI to help search for help during the tasks while following the weekly code-alongs. It was used as a tool for research purposes.

Throughout the project, when stuck LLM usage was used as a guide specifically with the intention and focus on explanation rather than automated task completion. 