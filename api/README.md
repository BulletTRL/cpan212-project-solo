# PlatePlan API

The Express API for PlatePlan. Meal plans and meal items are saved in MongoDB with Mongoose, and food data comes from Health Canada's Canadian Nutrient File (CNF) API.

## Run it

Needs Node 24.

```bash
cd api
npm install
cp .env.example .env
npm run seed
npm run dev
```

The API runs at http://localhost:4000. `npm start` runs it without the file watcher.

### MongoDB

Put your connection string in `MONGODB_URI` in `.env`. For MongoDB Atlas it looks like `mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/plateplan` (the part after the last / is the database name). A local MongoDB works too: `mongodb://127.0.0.1:27017/plateplan`. The server connects before it starts listening, and stops with a message if MONGODB_URI is missing or the database can't be reached.

### Seed data

`npm run seed` deletes everything and adds 30 meal plans and their meal items, using real CNF values. Run it again any time to reset the data.

## Environment variables

| Variable | What it's for | Default |
|---|---|---|
| PORT | Port the server listens on | 4000 |
| MONGODB_URI | MongoDB connection string (required) | none |
| CNF_API_BASE_URL | Base address of the CNF API | https://food-nutrition.canada.ca/api/canadian-nutrient-file |
| CNF_TIMEOUT_MS | How long to wait for the CNF API before giving up (504) | 8000 |
| CNF_CACHE_TTL_MS | How long CNF answers stay in the memory cache | 3600000 (1 hour) |

The CNF API doesn't need a key.

## Endpoints

| Method | Path | What it does | Success | Errors |
|---|---|---|---|---|
| GET | /api/plans | List meal plans with filtering, sorting and pages (see below) | 200 | 400 |
| GET | /api/plans/:id | Get one meal plan with its items and totals | 200 | 404 |
| POST | /api/plans | Create a meal plan | 201 | 400 |
| PATCH | /api/plans/:id | Update a meal plan | 200 | 400, 404 |
| DELETE | /api/plans/:id | Delete a meal plan and its items | 204 | 404 |
| GET | /api/meal-items?planId=... | List the items in a plan | 200 | 400, 404 |
| GET | /api/meal-items/:id | Get one meal item, with its plan filled in (populate) | 200 | 404 |
| POST | /api/meal-items | Add a CNF food to a plan (macros worked out from the CNF values) | 201 | 400, 404, 502, 504 |
| PATCH | /api/meal-items/:id | Change the grams or meal type (macros are recalculated) | 200 | 400, 404 |
| DELETE | /api/meal-items/:id | Remove a food from a plan | 204 | 404 |
| GET | /api/foods/search?q=chicken | Search CNF foods by name (up to 20 results) | 200 | 400, 502, 504 |
| GET | /api/foods/:code | One CNF food with calories, protein, carbs and fat per 100 g | 200 | 404, 502, 504 |

Every error comes back as `{ "error": { "message": "...", "details": ... } }`. A badly formed id and an id that doesn't exist both get a 404.

### List query parameters (GET /api/plans)

| Parameter | What it does | Example |
|---|---|---|
| q | Plan names that contain this text (any case, up to 60 characters) | ?q=gym |
| from | Plans on or after this date | ?from=2026-12-01 |
| sort | date, name, calorieGoal or createdAt. Put - in front for reverse order. Anything else is a 400. Default -date | ?sort=name |
| page | Page number, 1 or more. Default 1 | ?page=2 |
| limit | Plans per page, 1 to 50. Default 10 | ?limit=20 |

The response is `{ "data": [...], "page": 1, "limit": 10, "total": 30, "totalPages": 3 }`. Each plan in the list has `itemCount` and `totals`.

Changes from the M1 endpoint list: updates use PATCH instead of PUT, because only the fields you send are changed. GET /api/meal-items can also return 404 when the planId doesn't exist.

### Request bodies

Meal plan:

```json
{ "name": "Gym day", "date": "2026-12-01", "calorieGoal": 2800, "proteinGoal": 160, "notes": "Leg day" }
```

name (1 to 60 characters), date (YYYY-MM-DD) and calorieGoal (whole number, 800 to 6000) are required. proteinGoal (0 to 400) and notes (up to 300 characters) are optional.

Meal item:

```json
{ "planId": "<a plan id>", "mealType": "lunch", "foodCode": 603, "grams": 150 }
```

mealType is breakfast, lunch, dinner or snack. grams is 1 to 2000. On PATCH you can only change mealType and grams.

### How the CNF endpoint works

The CNF API has no search, so the server downloads the full food list (about 5,700 foods) once and searches it itself. The food list and each food's nutrients are saved in a memory cache with an expiry, so asking again inside the cache time doesn't call the CNF API. The terminal prints `CNF cache hit: ...` when that happens. Calls stop after CNF_TIMEOUT_MS and come back as a 504; any other failure comes back as a 502.

## Testing

Run these in Git Bash on Windows with the API running. Copy a real id from the list responses where it says `<plan id>` or `<item id>`.

```bash
# 200 - list plans (first page)
curl -i http://localhost:4000/api/plans

# 200 - search, sort and page through plans
curl -i "http://localhost:4000/api/plans?q=day&sort=name&page=2&limit=5"

# 400 - sort on a field that isn't allowed
curl -i "http://localhost:4000/api/plans?sort=password"

# 400 - limit over 50
curl -i "http://localhost:4000/api/plans?limit=500"

# 200 - one plan
curl -i http://localhost:4000/api/plans/<plan id>

# 404 - badly formed id
curl -i http://localhost:4000/api/plans/not-a-real-id

# 404 - well formed id that doesn't exist
curl -i http://localhost:4000/api/plans/6b0f01f0f607da4307dd0000

# 201 - create a plan
curl -i -X POST http://localhost:4000/api/plans -H "Content-Type: application/json" -d '{"name":"Cheat day","date":"2026-12-05","calorieGoal":3200}'

# 400 - create a plan with bad fields (details name every field that failed)
curl -i -X POST http://localhost:4000/api/plans -H "Content-Type: application/json" -d '{"name":"","date":"12/05","calorieGoal":50}'

# 200 - update a plan
curl -i -X PATCH http://localhost:4000/api/plans/<plan id> -H "Content-Type: application/json" -d '{"notes":"Meal prep Sunday"}'

# 204 - delete a plan
curl -i -X DELETE http://localhost:4000/api/plans/<plan id>

# 200 - items in a plan
curl -i "http://localhost:4000/api/meal-items?planId=<plan id>"

# 400 - items without a planId
curl -i http://localhost:4000/api/meal-items

# 201 - add 200 g of banana to a plan
curl -i -X POST http://localhost:4000/api/meal-items -H "Content-Type: application/json" -d '{"planId":"<plan id>","mealType":"snack","foodCode":1704,"grams":200}'

# 400 - add an item with bad fields
curl -i -X POST http://localhost:4000/api/meal-items -H "Content-Type: application/json" -d '{"mealType":"brunch","grams":0}'

# 200 - one item
curl -i http://localhost:4000/api/meal-items/<item id>

# 200 - change the grams (calories and macros are recalculated)
curl -i -X PATCH http://localhost:4000/api/meal-items/<item id> -H "Content-Type: application/json" -d '{"grams":100}'

# 204 - delete an item
curl -i -X DELETE http://localhost:4000/api/meal-items/<item id>

# 404 - item that doesn't exist
curl -i http://localhost:4000/api/meal-items/not-a-real-id

# 200 - search CNF foods (run it twice: the second time the terminal shows a cache hit)
curl -i "http://localhost:4000/api/foods/search?q=chicken%20breast"

# 400 - search without q
curl -i http://localhost:4000/api/foods/search

# 200 - one CNF food with its values per 100 g
curl -i http://localhost:4000/api/foods/603

# 404 - CNF food code that doesn't exist
curl -i http://localhost:4000/api/foods/999999

# 404 - route that doesn't exist
curl -i http://localhost:4000/api/nothing
```
