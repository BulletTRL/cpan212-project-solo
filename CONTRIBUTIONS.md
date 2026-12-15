# Contributions

## M1

### Tyler Lewis (@BulletTRL)
- Items 1 to 7: the whole proposal (problem and users, features, external API, data model, endpoint list, wireframes, team roles)
- Item 8: repo setup (folders, READMEs, .gitignore)
- I'm doing the project solo, so every item is mine

## M2

### Tyler Lewis (@BulletTRL)
- Item 1: api/ project setup (Node 24, Express 5, scripts, .nvmrc, .env.example)
- Items 2 and 3: meal plans and meal items, full CRUD with routers in routes/ and handlers in controllers/
- Item 4: validation for both resources with my own validator functions
- Items 5 and 6: 404 handler, error handler and status codes
- Item 7: CNF food search and food details with a timeout, an expiring cache and 502/504 errors
- Items 8 and 9: api/README.md with run steps, variables, endpoint table and curl tests
- I'm doing the project solo, so every item is mine

## M3

### Tyler Lewis (@BulletTRL)
- Item 1: web/ Next.js 16 app (JavaScript, App Router, no Tailwind), npm run build passes
- Item 2: pages for the plan list, plan detail (/plans/[id]), create and edit, linked from the header
- Items 3 and 4: lib/plans.js server fetches with API_ORIGIN, /api rewrite in next.config.mjs, web/.env.example
- Item 5: PlanForm for create and edit, add food form, buttons disabled while sending, API field errors shown
- Item 6: loading, empty, not found and error states
- Item 7: StarredPlansProvider context used on the list, detail and starred pages
- Item 8: Canadian Nutrient File search and per 100 g values on the plan page, through the Express endpoints
- Item 9: root README run steps and this section
- I'm doing the project solo, so every item is mine

## M4

### Tyler Lewis (@BulletTRL)
- Item 1: MongoDB connection in src/db.js before app.listen, exits without MONGODB_URI, sanitizeFilter on
- Item 2: MealPlan and MealItem Mongoose models with schema validation, in-memory arrays removed, updates use returnDocument and runValidators
- Item 3: MealItem refs MealPlan, GET /api/meal-items/:id uses populate
- Item 4: Mongoose validation errors as 400 with field details, bad and missing ids as 404
- Item 5: search, date filter, allowlisted sort, capped limit and page counts on GET /api/plans
- Item 6: search box, sort links and Previous/Next on the plans page, all kept in the URL
- Item 7: npm run seed with 30 meal plans and their items
- Item 8: api/README.md database setup, seed command and query parameters
- I'm doing the project solo, so every item is mine


## M5

### Tyler Lewis (@BulletTRL)
- Item 1: User model with a unique email, bcryptjs password hash, 8 to 72 character rule, hash left out of every response
- Item 2: register, login, logout and me routes, same 401 message for a wrong email or password
- Item 3: express-session with connect-mongo, httpOnly and sameSite lax cookie (secure in production), new session id on register and login, server stops without SESSION_SECRET
- Items 4 and 5: requireAuth on every create, update and delete route, owner saved on plans and meal items, 403 for anyone else
- Item 6: login and register pages with the API errors, header with the signed in user and a logout button, proxy.js sends signed out users to login from the create and edit pages, edit and delete buttons only on your own plans
- Items 7 and 8: helmet and express-rate-limit (limit 10 per 15 minutes) on register and login
- Item 9: .env.example files with fake values only, no secrets in the repo
- Item 10: auth curl tests with a cookie jar, new variables and demo accounts in api/README.md, and this section
- I'm doing the project solo, so every item is mine

## M6

### Tyler Lewis (@BulletTRL)
- Item 1: API on Render from render.yaml (free plan, Oregon), MONGODB_URI and SESSION_SECRET set in the Render dashboard, trust proxy from TRUST_PROXY=1, secure session cookie in production, Node pinned to 24.x, health check that includes the database, clean shutdown
- Item 2: Atlas free cluster with its own plateplan_app user (readWrite on plateplan only), 0.0.0.0/0 network access explained in the README, sample data loaded with npm run seed
- Item 3: web app on Vercel Hobby with the root folder set to web and API_ORIGIN set to the Render URL, build fails without API_ORIGIN
- Item 4: register, login, create, edit, delete, owner checks, filter, sort, paging, CNF data and logout checked on the live site
- Items 5 and 6: test account and README with live URLs, run steps, environment variables, screenshots and known problems
- Item 7: presentation video
- Item 11: calorie breakdown chart on the meal plan page (Beyond the checklist)
- I'm doing the project solo, so every item is mine
