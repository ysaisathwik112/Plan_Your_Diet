import { Hono } from "hono";
import { cors } from "hono/cors";
import { getCookie, setCookie } from "hono/cookie";
import {
  authMiddleware,
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";

interface EnvWithAuth extends Env {
  MOCHA_USERS_SERVICE_API_URL: string;
  MOCHA_USERS_SERVICE_API_KEY: string;
}

const app = new Hono<{ Bindings: EnvWithAuth }>();

// CORS middleware
app.use("*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization", "x-api-key"],
  credentials: true,
}));

// Auth endpoints
app.get('/api/oauth/google/redirect_url', async (c) => {
  const redirectUrl = await getOAuthRedirectUrl('google', {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get('/api/logout', async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === 'string') {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    sameSite: 'none',
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// User profile endpoints
app.get("/api/profile", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "User not found" }, 401);
  }
  
  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE user_id = ?"
  ).bind(user.id).first();
  
  return c.json(profile);
});

app.post("/api/profile", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "User not found" }, 401);
  }
  const body = await c.req.json();
  
  const { age, gender, weight, height, activity_level, goal, dietary_preferences, health_conditions } = body;
  
  // Calculate target calories using Mifflin-St Jeor equation
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  
  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extremely_active: 1.9
  };
  
  let targetCalories = bmr * (activityMultipliers[activity_level] || 1.2);
  
  // Adjust for goals
  if (goal === 'weight_loss') targetCalories -= 500;
  else if (goal === 'weight_gain') targetCalories += 500;
  
  // Calculate macros (40% carbs, 30% protein, 30% fat)
  const targetProtein = (targetCalories * 0.3) / 4; // 4 cal per gram
  const targetCarbs = (targetCalories * 0.4) / 4;
  const targetFat = (targetCalories * 0.3) / 9; // 9 cal per gram
  
  const existingProfile = await c.env.DB.prepare(
    "SELECT id FROM user_profiles WHERE user_id = ?"
  ).bind(user.id).first();
  
  if (existingProfile) {
    await c.env.DB.prepare(`
      UPDATE user_profiles SET 
        age = ?, gender = ?, weight = ?, height = ?, activity_level = ?, goal = ?,
        dietary_preferences = ?, health_conditions = ?, target_calories = ?,
        target_protein = ?, target_carbs = ?, target_fat = ?, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ?
    `).bind(age, gender, weight, height, activity_level, goal, dietary_preferences, health_conditions, 
            Math.round(targetCalories), Math.round(targetProtein), Math.round(targetCarbs), Math.round(targetFat), user.id).run();
  } else {
    await c.env.DB.prepare(`
      INSERT INTO user_profiles (user_id, age, gender, weight, height, activity_level, goal,
        dietary_preferences, health_conditions, target_calories, target_protein, target_carbs, target_fat)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(user.id, age, gender, weight, height, activity_level, goal, dietary_preferences, health_conditions,
            Math.round(targetCalories), Math.round(targetProtein), Math.round(targetCarbs), Math.round(targetFat)).run();
  }
  
  return c.json({ success: true, targetCalories: Math.round(targetCalories) });
});

// Food database endpoints
app.get("/api/foods", async (c) => {
  const category = c.req.query("category");
  const region = c.req.query("region");
  
  let query = "SELECT * FROM foods WHERE 1=1";
  const params = [];
  
  if (category) {
    query += " AND category = ?";
    params.push(category);
  }
  if (region) {
    query += " AND region = ?";
    params.push(region);
  }
  
  query += " ORDER BY name";
  
  const { results } = await c.env.DB.prepare(query).bind(...params).all();
  return c.json(results);
});

app.get("/api/foods/:id", async (c) => {
  const id = c.req.param("id");
  const food = await c.env.DB.prepare("SELECT * FROM foods WHERE id = ?").bind(id).first();
  
  if (!food) {
    return c.json({ error: "Food not found" }, 404);
  }
  
  return c.json(food);
});

// ML Recommendation endpoint
app.post("/api/recommend", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "User not found" }, 401);
  }
  const body = await c.req.json();
  const { date, mealType } = body;
  
  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE user_id = ?"
  ).bind(user.id).first();
  
  if (!profile) {
    return c.json({ error: "Profile not found" }, 404);
  }
  
  // Get user preferences
  const preferences = await c.env.DB.prepare(
    "SELECT * FROM user_preferences WHERE user_id = ?"
  ).bind(user.id).first();
  
  // Get existing meals for the day
  const existingMeals = await c.env.DB.prepare(
    "SELECT * FROM meal_plans WHERE user_id = ? AND plan_date = ?"
  ).bind(user.id, date).all();
  
  // Calculate remaining calories for the day
  let consumedCalories = 0;
  for (const meal of existingMeals.results) {
    consumedCalories += Number(meal.calories || 0);
  }
  
  const remainingCalories = Number(profile.target_calories || 2000) - consumedCalories;
  
  // ML-based recommendation logic
  const targetCals = Number(profile.target_calories || 2000);
  const mealCalorieTargets: Record<string, number> = {
    breakfast: targetCals * 0.25,
    lunch: targetCals * 0.35,
    dinner: targetCals * 0.30,
    snack: targetCals * 0.10
  };
  
  const targetCalories = Math.min(mealCalorieTargets[mealType] || targetCals * 0.25, remainingCalories);
  
  // Filter foods based on dietary preferences
  let foodQuery = "SELECT * FROM foods WHERE category = ?";
  const queryParams = [mealType === 'snack' ? 'snack' : mealType];
  
  if (profile.dietary_preferences && typeof profile.dietary_preferences === 'string') {
    const prefs = profile.dietary_preferences.split(',');
    if (prefs.includes('vegetarian')) {
      foodQuery += " AND is_vegetarian = 1";
    }
    if (prefs.includes('vegan')) {
      foodQuery += " AND is_vegan = 1";
    }
    if (prefs.includes('gluten_free')) {
      foodQuery += " AND is_gluten_free = 1";
    }
  }
  
  const { results: foods } = await c.env.DB.prepare(foodQuery).bind(...queryParams).all();
  
  // Simple ML algorithm: score foods based on nutritional fit
  const recommendations = foods.map(food => {
    const portion = 100; // base portion size
    const calories = (Number(food.calories_per_100g || 0) * portion) / 100;
    
    // Score based on how close calories are to target
    let score = 100 - Math.abs(calories - targetCalories) / targetCalories * 100;
    
    // Boost score for preferred foods
    if (preferences?.preferred_foods && typeof preferences.preferred_foods === 'string') {
      const preferredIds = JSON.parse(preferences.preferred_foods || '[]');
      if (preferredIds.includes(food.id)) {
        score += 20;
      }
    }
    
    // Reduce score for disliked foods
    if (preferences?.disliked_foods && typeof preferences.disliked_foods === 'string') {
      const dislikedIds = JSON.parse(preferences.disliked_foods || '[]');
      if (dislikedIds.includes(food.id)) {
        score -= 50;
      }
    }
    
    return {
      ...food,
      recommended_portion: portion,
      calories_for_portion: calories,
      score: Math.max(0, score)
    };
  }).sort((a, b) => b.score - a.score).slice(0, 5);
  
  return c.json(recommendations);
});

// Meal planning endpoints
app.post("/api/meal-plans", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "User not found" }, 401);
  }
  const body = await c.req.json();
  const { date, mealType, foodId, quantity } = body;
  
  const food = await c.env.DB.prepare("SELECT * FROM foods WHERE id = ?").bind(foodId).first();
  
  if (!food) {
    return c.json({ error: "Food not found" }, 404);
  }
  
  const calories = (Number(food.calories_per_100g || 0) * quantity) / 100;
  const protein = (Number(food.protein_per_100g || 0) * quantity) / 100;
  const carbs = (Number(food.carbs_per_100g || 0) * quantity) / 100;
  const fat = (Number(food.fat_per_100g || 0) * quantity) / 100;
  
  await c.env.DB.prepare(`
    INSERT INTO meal_plans (user_id, plan_date, meal_type, food_id, quantity, calories, protein, carbs, fat)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(user.id, date, mealType, foodId, quantity, calories, protein, carbs, fat).run();
  
  return c.json({ success: true });
});

app.get("/api/meal-plans", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "User not found" }, 401);
  }
  const date = c.req.query("date");
  
  let query = `
    SELECT mp.*, f.name as food_name, f.image_url, f.category
    FROM meal_plans mp 
    JOIN foods f ON mp.food_id = f.id 
    WHERE mp.user_id = ?
  `;
  const params = [user.id];
  
  if (date) {
    query += " AND mp.plan_date = ?";
    params.push(date);
  }
  
  query += " ORDER BY mp.plan_date DESC, mp.meal_type";
  
  const { results } = await c.env.DB.prepare(query).bind(...params).all();
  return c.json(results);
});

// Nutrition tracking
app.get("/api/nutrition/daily", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "User not found" }, 401);
  }
  const date = c.req.query("date") || new Date().toISOString().split('T')[0];
  
  // Get or create daily nutrition record
  let nutrition = await c.env.DB.prepare(
    "SELECT * FROM daily_nutrition WHERE user_id = ? AND date = ?"
  ).bind(user.id, date).first();
  
  if (!nutrition) {
    await c.env.DB.prepare(
      "INSERT INTO daily_nutrition (user_id, date) VALUES (?, ?)"
    ).bind(user.id, date).run();
    
    nutrition = await c.env.DB.prepare(
      "SELECT * FROM daily_nutrition WHERE user_id = ? AND date = ?"
    ).bind(user.id, date).first();
  }
  
  // Calculate totals from meal plans
  const { results: meals } = await c.env.DB.prepare(`
    SELECT COALESCE(SUM(calories), 0) as total_calories,
           COALESCE(SUM(protein), 0) as total_protein,
           COALESCE(SUM(carbs), 0) as total_carbs,
           COALESCE(SUM(fat), 0) as total_fat
    FROM meal_plans 
    WHERE user_id = ? AND plan_date = ? AND is_completed = 1
  `).bind(user.id, date).all();
  
  const totals = meals[0] || { total_calories: 0, total_protein: 0, total_carbs: 0, total_fat: 0 };
  
  // Update daily nutrition
  await c.env.DB.prepare(`
    UPDATE daily_nutrition 
    SET total_calories = ?, total_protein = ?, total_carbs = ?, total_fat = ?, updated_at = CURRENT_TIMESTAMP
    WHERE user_id = ? AND date = ?
  `).bind(Number(totals.total_calories || 0), Number(totals.total_protein || 0), Number(totals.total_carbs || 0), Number(totals.total_fat || 0), user.id, date).run();
  
  return c.json({
    ...nutrition,
    ...totals
  });
});

export default app;
