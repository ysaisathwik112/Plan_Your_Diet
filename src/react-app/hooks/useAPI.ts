import { useState, useEffect } from 'react';
import type { UserProfile, Food, FoodRecommendation, MealPlan, DailyNutrition } from '@/shared/types';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/profile');
      if (response.ok) {
        const data = await response.json();
        setProfile(data);
      } else {
        setProfile(null);
      }
    } catch (err) {
      setError('Failed to fetch profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (profileData: any) => {
    try {
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData)
      });
      
      if (response.ok) {
        await fetchProfile();
        return await response.json();
      } else {
        throw new Error('Failed to update profile');
      }
    } catch (err) {
      setError('Failed to update profile');
      throw err;
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return { profile, loading, error, updateProfile, refetch: fetchProfile };
}

export function useFoods(category?: string, region?: string) {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (category) params.append('category', category);
        if (region) params.append('region', region);
        
        const response = await fetch(`/api/foods?${params.toString()}`);
        if (response.ok) {
          const data = await response.json();
          setFoods(data);
        } else {
          throw new Error('Failed to fetch foods');
        }
      } catch (err) {
        setError('Failed to fetch foods');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, [category, region]);

  return { foods, loading, error };
}

export function useRecommendations() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const getRecommendations = async (date: string, mealType: string): Promise<FoodRecommendation[]> => {
    try {
      setLoading(true);
      setError('');
      
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, mealType })
      });
      
      if (response.ok) {
        return await response.json();
      } else {
        throw new Error('Failed to get recommendations');
      }
    } catch (err) {
      const errorMessage = 'Failed to get recommendations';
      setError(errorMessage);
      console.error(err);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { getRecommendations, loading, error };
}

export function useMealPlans(date?: string) {
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  const fetchMealPlans = async () => {
    try {
      setLoading(true);
      const params = date ? `?date=${date}` : '';
      const response = await fetch(`/api/meal-plans${params}`);
      
      if (response.ok) {
        const data = await response.json();
        setMealPlans(data);
      } else {
        throw new Error('Failed to fetch meal plans');
      }
    } catch (err) {
      setError('Failed to fetch meal plans');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addMealPlan = async (mealPlanData: any) => {
    try {
      const response = await fetch('/api/meal-plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mealPlanData)
      });
      
      if (response.ok) {
        await fetchMealPlans();
        return await response.json();
      } else {
        throw new Error('Failed to add meal plan');
      }
    } catch (err) {
      setError('Failed to add meal plan');
      throw err;
    }
  };

  useEffect(() => {
    fetchMealPlans();
  }, [date]);

  return { mealPlans, loading, error, addMealPlan, refetch: fetchMealPlans };
}

export function useDailyNutrition(date?: string) {
  const [nutrition, setNutrition] = useState<DailyNutrition | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchNutrition = async () => {
      try {
        setLoading(true);
        const params = date ? `?date=${date}` : '';
        const response = await fetch(`/api/nutrition/daily${params}`);
        
        if (response.ok) {
          const data = await response.json();
          setNutrition(data);
        } else {
          throw new Error('Failed to fetch nutrition data');
        }
      } catch (err) {
        setError('Failed to fetch nutrition data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNutrition();
  }, [date]);

  return { nutrition, loading, error };
}
