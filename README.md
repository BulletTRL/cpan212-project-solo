# PlatePlan

A meal planner for students that adds up calories, protein, carbs and fat using Health Canada's Canadian Nutrient File. Make a plan for a day, search real foods, pick how many grams you ate, and see your totals against your own calorie and protein goals.

![Meal plans list](docs/screenshots/plans.png)
![Meal plan with the calorie chart](docs/screenshots/plan.png)
![Meals and Canadian Nutrient File values](docs/screenshots/food-facts.png)

## Live site

- Web: https://plateplan-olive.vercel.app
- API: https://plateplan-api.onrender.com (health check at https://plateplan-api.onrender.com/api/health)

The API is on Render's free plan, so it sleeps when nobody uses it. The first request after a while can take up to a minute.

## Test account

| Email | Password |
|---|---|
| jordan@example.com | plateplan-demo-jordan |

Jordan already owns half of the sample meal plans. A second account, riley@example.com / plateplan-demo-riley, owns the other half, so you can check that you can't edit someone else's plan. These passwords are only used for this demo.

## Presentation video

https://youtu.be/RcS709u2bhE

## Members

CPAN 212, Term Project. Group: solo (no group number)

| Member | GitHub | What they built |
|---|---|---|
| Tyler Lewis | [@BulletTRL](https://github.com/BulletTRL) | Everything: the proposal, the Express API, the Next.js site, MongoDB, login, deployment and the calorie chart |

The proposal is in [docs/proposal.md](docs/proposal.md).

## Tech stack

- Express 5 API on Node 24, with Mongoose 9, express-session with connect-mongo, bcryptjs, helmet and express-rate-limit
- Next.js 16 (App Router) with React 19 and plain CSS
- MongoDB Atlas (free M0 cluster)
- Canadian Nutrient File API from Health Canada for food data (no key needed)
- Hosting: Render for the API, Vercel for the website

## Beyond the checklist

Every meal plan page has a "Where the calories come from" chart, built by Tyler Lewis. A donut chart shows what share of the plan's calories comes from protein, carbs and fat (4, 4 and 9 kcal per gram), and a bar for each meal shows how the calories are spread over the day. It's drawn with plain SVG and CSS in `web/components/MacroChart.js`, with no chart library, and it updates as soon as you add or remove a food.

## Folders

- `api/` Express API. Endpoints and curl tests are in [api/README.md](api/README.md)
- `web/` Next.js app. More details in [web/README.md](web/README.md)
- `docs/` proposal, wireframes and screenshots
- `render.yaml` Render Blueprint for the API

## Run it locally

You need Node 24 and a MongoDB database (Atlas or local). Use two terminals.

Terminal 1, the API:

```bash
cd api
npm install
cp .env.example .env
npm run seed
npm run dev
```

The API runs at http://localhost:4000. Variables in `api/.env`:

| Variable | What it is |
|---|---|
| `PORT` | Port for the API, 4000 by default |
| `MONGODB_URI` | MongoDB connection string, ending in `/plateplan` |
| `SESSION_SECRET` | Long random value that signs the session cookie |
| `CNF_API_BASE_URL` | Canadian Nutrient File API address |
| `CNF_TIMEOUT_MS`, `CNF_CACHE_TTL_MS` | Timeout and cache time for CNF requests |
| `NODE_ENV` | `development` locally, `production` on Render |
| `TRUST_PROXY` | Empty locally, `1` on Render |

`npm run seed` deletes everything and loads 2 users, 30 meal plans and 120 meal items.

Terminal 2, the website:

```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The only variable is `API_ORIGIN`, the address of the API (http://localhost:4000 locally). The browser calls `/api/...` on the Next.js server, which forwards it to the API, so the login cookie stays on the website's own domain.

## Deployment

- Database: MongoDB Atlas free cluster with its own database user, `plateplan_app`, that can only read and write the `plateplan` database.
- API: Render free web service from `render.yaml`, in Oregon next to the database. `MONGODB_URI` and `SESSION_SECRET` are set in the Render dashboard, not in the code. `NODE_ENV=production` and `TRUST_PROXY=1` make Express trust Render's proxy, so the session cookie is sent as `Secure`. Render waits for `/api/health` to report the database as connected before it switches to a new deploy.
- Website: Vercel Hobby with the root folder set to `web` and `API_ORIGIN` set to the Render URL. The build stops with an error if `API_ORIGIN` is missing.

### Atlas network access

Atlas allows connections from `0.0.0.0/0`, meaning any IP address, because Render's free plan doesn't have a fixed IP address to allow. The risk is that anyone on the internet can try to reach the database. What still protects it: every connection needs the `plateplan_app` username and its long random password, that user can only touch the `plateplan` database, the password is only stored in Render and in my local `.env` (never in the repo), and Atlas only accepts encrypted (TLS) connections.

## Known problems

- The first request after the API has been idle can take up to a minute while Render wakes it up.
- The Canadian Nutrient File has no search endpoint, so the API downloads the full food list once and keeps it in memory for an hour. The first food search after the API wakes up is slower.
- Starred plans are saved in the browser, so they don't follow you to another device.

## AI use

I used Claude (an AI assistant) during M1 to help brainstorm app ideas, test which free nutrition APIs worked, and help draft and check the proposal and wireframes against the rubric. I went through all of it, checked the API request myself, and made the final decisions on the app.

M2-M4 Googles ai was used when researching and brainstorming the idea, and AI assisted writing tools through google docs for drafting the proposal, aswell as googles automated AI to help search for help during the tasks while following the weekly code-alongs. It was used as a tool for research purposes.

Throughout the project, when stuck LLM usage was used as a guide specifically with the intention and focus on explanation rather than automated task completion. 