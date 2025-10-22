import z from "zod";

// User Profile Schema
export const UserProfileSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  age: z.number().min(1).max(120),
  gender: z.enum(['male', 'female', 'other']),
  weight: z.number().min(20).max(300), // kg
  height: z.number().min(100).max(250), // cm
  activity_level: z.enum(['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extremely_active']),
  goal: z.enum(['weight_loss', 'weight_gain', 'maintenance', 'muscle_gain']),
  dietary_preferences: z.string().optional(),
  health_conditions: z.string().optional(),
  target_calories: z.number(),
  target_protein: z.number(),
  target_carbs: z.number(),
  target_fat: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type UserProfile = z.infer<typeof UserProfileSchema>;

// Food Schema
export const FoodSchema = z.object({
  id: z.number(),
  name: z.string(),
  category: z.enum(['breakfast', 'lunch', 'dinner', 'snack', 'beverage']),
  region: z.enum(['andhra_pradesh', 'telangana', 'kerala', 'karnataka', 'tamil_nadu']).optional(),
  cuisine_type: z.enum(['traditional', 'modern', 'fusion']).optional(),
  calories_per_100g: z.number(),
  protein_per_100g: z.number(),
  carbs_per_100g: z.number(),
  fat_per_100g: z.number(),
  fiber_per_100g: z.number().default(0),
  sugar_per_100g: z.number().default(0),
  sodium_per_100mg: z.number().default(0),
  is_vegetarian: z.boolean().default(true),
  is_vegan: z.boolean().default(false),
  is_gluten_free: z.boolean().default(true),
  preparation_time: z.number().optional(),
  difficulty_level: z.enum(['easy', 'medium', 'hard']).optional(),
  ingredients: z.string().optional(),
  description: z.string().optional(),
  image_url: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type Food = z.infer<typeof FoodSchema>;

// Food Recommendation Schema
export const FoodRecommendationSchema = FoodSchema.extend({
  recommended_portion: z.number(),
  calories_for_portion: z.number(),
  score: z.number(),
});

export type FoodRecommendation = z.infer<typeof FoodRecommendationSchema>;

// Meal Plan Schema
export const MealPlanSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  plan_date: z.string(),
  meal_type: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  food_id: z.number(),
  quantity: z.number(),
  calories: z.number(),
  protein: z.number(),
  carbs: z.number(),
  fat: z.number(),
  is_completed: z.boolean().default(false),
  completed_at: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
  // Joined fields
  food_name: z.string().optional(),
  image_url: z.string().optional(),
  category: z.string().optional(),
});

export type MealPlan = z.infer<typeof MealPlanSchema>;

// Daily Nutrition Schema
export const DailyNutritionSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  date: z.string(),
  total_calories: z.number().default(0),
  total_protein: z.number().default(0),
  total_carbs: z.number().default(0),
  total_fat: z.number().default(0),
  total_fiber: z.number().default(0),
  water_intake: z.number().default(0),
  weight_recorded: z.number().optional(),
  notes: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type DailyNutrition = z.infer<typeof DailyNutritionSchema>;

// API Request/Response types
export const ProfileSetupSchema = z.object({
  age: z.number().min(1).max(120),
  gender: z.enum(['male', 'female', 'other']),
  weight: z.number().min(20).max(300),
  height: z.number().min(100).max(250),
  activity_level: z.enum(['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extremely_active']),
  goal: z.enum(['weight_loss', 'weight_gain', 'maintenance', 'muscle_gain']),
  dietary_preferences: z.string().optional(),
  health_conditions: z.string().optional(),
});

export type ProfileSetup = z.infer<typeof ProfileSetupSchema>;

export const RecommendationRequestSchema = z.object({
  date: z.string(),
  mealType: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
});

export type RecommendationRequest = z.infer<typeof RecommendationRequestSchema>;

export const MealPlanRequestSchema = z.object({
  date: z.string(),
  mealType: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  foodId: z.number(),
  quantity: z.number(),
});

export type MealPlanRequest = z.infer<typeof MealPlanRequestSchema>;

// Constants
export const REGIONS = {
  andhra_pradesh: 'Andhra Pradesh',
  telangana: 'Telangana', 
  kerala: 'Kerala',
  karnataka: 'Karnataka',
  tamil_nadu: 'Tamil Nadu'
} as const;

export const MEAL_TYPES = {
  breakfast: 'Breakfast',
  lunch: 'Lunch', 
  dinner: 'Dinner',
  snack: 'Snack'
} as const;

export const ACTIVITY_LEVELS = {
  sedentary: 'Sedentary (little or no exercise)',
  lightly_active: 'Lightly Active (light exercise 1-3 days/week)',
  moderately_active: 'Moderately Active (moderate exercise 3-5 days/week)', 
  very_active: 'Very Active (hard exercise 6-7 days/week)',
  extremely_active: 'Extremely Active (very hard exercise, physical job)'
} as const;

export const GOALS = {
  weight_loss: 'Weight Loss',
  weight_gain: 'Weight Gain',
  maintenance: 'Maintain Weight',
  muscle_gain: 'Muscle Gain'
} as const;
