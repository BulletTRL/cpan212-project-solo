# PlatePlan: Proposal and API Design (M1)

Tyler Lewis (solo)

## 1. Problem and users

PlatePlan is for college students in Ontario who are trying to eat better on a budget, like people trying to hit a protein goal for the gym, cut down on calories, or just follow Canada's Food Guide a bit more. Most of us either don't track what we eat at all or use apps that are full of ads, want a subscription for basic stuff, and are mostly built around American food data.

The problem is that it's hard to plan a day of eating ahead of time and actually know if it hits your goals. PlatePlan lets a student build a meal plan for a day, add foods from Health Canada's Canadian Nutrient File, set how many grams of each, and see the calories, protein, carbs and fat add up against their goal before they even cook anything.

## 2. Features

### MVP (working by M6)

1. A user can create, edit and delete a meal plan for a day with a name, date, calorie goal and protein goal.
2. A user can search Canadian foods by name and see the calories, protein, carbs and fat per 100 g.
3. A user can add a food to breakfast, lunch, dinner or snacks in a meal plan with the amount in grams.
4. A user can change the grams of a food in a plan or remove it.
5. A user can see the total calories and macros for each meal and for the whole day compared to their goals.
6. A user can see a list of all their meal plans and filter, sort and page through them.
7. A signed-in user can only see, edit and delete their own meal plans.

### Later (not this term)

- A grocery list made from all the foods in a week of plans
- A weekly chart of calories and protein
- Copying a plan to another day
- Scanning a barcode to add a food
- A French version of the site (the API already supports French)
- Sharing a plan with a friend

## 3. External API

**Canadian Nutrient File (CNF) API** from Health Canada

- Docs: https://health-products.canada.ca/api/documentation/cnf-documentation-en.html
- Base URL: https://food-nutrition.canada.ca/api/canadian-nutrient-file/
- Key: none needed
- Limits and terms: no rate limits are listed, but it's a free government API so I'll cache the results on my server and not call it every time. The data is under the Open Government Licence - Canada, so it's free to use as long as I credit Health Canada as the source (I'll put that in the app footer).
- There's no search endpoint. `/food/` returns the whole list of about 5,690 foods, so my Express server will download it once, keep it in the memory cache with an expiry, and search it itself.
- Feature it's used for: features 2 and 3 (searching foods and getting their nutrients when adding them to a plan).

**Request I ran:**

```
https://food-nutrition.canada.ca/api/canadian-nutrient-file/nutrientamount/?id=603&lang=en&type=json
```

Food 603 is "Chicken, broiler, breast, meat, fried". The response has 96 nutrients, trimmed to the 4 I'll use (values are per 100 g):

```json
[
  { "food_code": 603, "nutrient_name_id": 208, "nutrient_web_name": "Energy (kcal)", "nutrient_value": 187.0 },
  { "food_code": 603, "nutrient_name_id": 203, "nutrient_web_name": "Protein", "nutrient_value": 33.44 },
  { "food_code": 603, "nutrient_name_id": 204, "nutrient_web_name": "Total Fat", "nutrient_value": 4.71 },
  { "food_code": 603, "nutrient_name_id": 205, "nutrient_web_name": "Carbohydrate", "nutrient_value": 0.51 }
]
```

My API will turn that into its own simpler shape:

```json
{ "code": 603, "name": "Chicken, broiler, breast, meat, fried", "per100g": { "calories": 187, "protein": 33.44, "carbs": 0.51, "fat": 4.71 } }
```

## 4. Data model draft

### User

| Field | Type | Required |
|---|---|---|
| name | String | yes |
| email | String (unique) | yes |
| passwordHash | String | yes |
| createdAt | Date | yes (automatic) |

### MealPlan

| Field | Type | Required |
|---|---|---|
| name | String (1 to 60 characters) | yes |
| date | Date | yes |
| calorieGoal | Number (800 to 6000) | yes |
| proteinGoal | Number (0 to 400) | no |
| notes | String (up to 300 characters) | no |
| owner | ObjectId, ref User | yes (from M5) |
| createdAt, updatedAt | Date | yes (automatic) |

### MealItem

| Field | Type | Required |
|---|---|---|
| plan | ObjectId, ref MealPlan | yes |
| mealType | String, one of breakfast, lunch, dinner, snack | yes |
| foodCode | Number (the CNF food code) | yes |
| foodName | String | yes |
| grams | Number (1 to 2000) | yes |
| calories | Number | yes |
| protein | Number | yes |
| carbs | Number | yes |
| fat | Number | yes |
| createdAt | Date | yes (automatic) |

The calories and macros are worked out from the CNF values when the food is added (grams / 100 x the per 100 g value) and saved on the item, so the plan still shows the same numbers even if the API is down later.

### Relationships

- A user owns many meal plans. Each meal plan belongs to one user.
- A meal plan has many meal items. Each meal item belongs to one meal plan.
- Each meal item points to one food in the CNF by its food code (that data isn't stored in my database, only the numbers I need).

## 5. Endpoint list

| Method | Path | What it does | Success | Errors |
|---|---|---|---|---|
| GET | /api/plans | List meal plans | 200 | 400 (bad query, from M4) |
| GET | /api/plans/:id | Get one meal plan | 200 | 404 |
| POST | /api/plans | Create a meal plan | 201 | 400 |
| PUT | /api/plans/:id | Update a meal plan | 200 | 400, 404 |
| DELETE | /api/plans/:id | Delete a meal plan (and its items) | 204 | 404 |
| GET | /api/meal-items?planId=... | List the items in a plan | 200 | 400 |
| GET | /api/meal-items/:id | Get one meal item | 200 | 404 |
| POST | /api/meal-items | Add a food to a plan | 201 | 400, 404 (plan not found) |
| PUT | /api/meal-items/:id | Update a meal item (grams or meal type) | 200 | 400, 404 |
| DELETE | /api/meal-items/:id | Remove a food from a plan | 204 | 404 |
| GET | /api/foods/search?q=chicken | Search CNF foods by name (uses the external API) | 200 | 400 (missing q), 502, 504 |
| GET | /api/foods/:code | Get one CNF food with calories and macros per 100 g (uses the external API) | 200 | 404, 502, 504 |

Every error comes back as `{ "error": { "message": "...", "details": ... } }`.

## 6. Wireframes

1. List of meal plans

![List page](wireframes/1-list.png)

2. Meal plan detail

![Detail page](wireframes/2-detail.png)

3. Create a meal plan

![Create form](wireframes/3-create.png)

4. Edit a meal plan

![Edit form](wireframes/4-edit.png)

5. Add a food to a meal (search the CNF)

![Add food page](wireframes/5-add-food.png)

## 7. Team roles

I'm doing the project solo, so I'm the lead for everything:

| Area | Lead |
|---|---|
| API (Express) | Tyler Lewis |
| Frontend (Next.js) | Tyler Lewis |
| Database (MongoDB) | Tyler Lewis |
| Repo and pull requests | Tyler Lewis |
