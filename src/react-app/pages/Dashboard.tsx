import { useState } from 'react';
import { format } from 'date-fns';
import { useProfile, useDailyNutrition, useMealPlans } from '@/react-app/hooks/useAPI';
import Navigation from '@/react-app/components/Navigation';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';
import { 
  Target, 
  TrendingUp, 
  Calendar, 
  Utensils,
  Flame,
  Zap,
  Droplets,
  Activity
} from 'lucide-react';

export default function Dashboard() {
  const [currentDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const { profile, loading: profileLoading } = useProfile();
  const { nutrition, loading: nutritionLoading } = useDailyNutrition(currentDate);
  const { mealPlans, loading: mealsLoading } = useMealPlans(currentDate);

  const isLoading = profileLoading || nutritionLoading || mealsLoading;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Target className="w-16 h-16 text-orange-600 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Complete Your Profile</h2>
            <p className="text-gray-600 mb-6">
              Set up your profile to get personalized South Indian meal recommendations
            </p>
            <a 
              href="/profile"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-xl hover:from-orange-700 hover:to-red-700 transition-all duration-200"
            >
              Set Up Profile
            </a>
          </div>
        </div>
      </div>
    );
  }

  const todaysMeals = mealPlans.filter(meal => meal.plan_date === currentDate);
  const calorieProgress = nutrition ? (nutrition.total_calories / profile.target_calories) * 100 : 0;
  const proteinProgress = nutrition ? (nutrition.total_protein / profile.target_protein) * 100 : 0;
  const carbsProgress = nutrition ? (nutrition.total_carbs / profile.target_carbs) * 100 : 0;
  const fatProgress = nutrition ? (nutrition.total_fat / profile.target_fat) * 100 : 0;

  return (
    <div className="min-h-screen relative"
         style={{
           backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.9), rgba(254, 242, 242, 0.9)), url('https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1920')`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {profile.user_id}!
          </h1>
          <p className="text-gray-600">
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Calories Today</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(nutrition?.total_calories || 0)}
                </p>
                <p className="text-xs text-gray-500">
                  of {profile.target_calories} goal
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(calorieProgress, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Protein</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(nutrition?.total_protein || 0)}g
                </p>
                <p className="text-xs text-gray-500">
                  of {Math.round(profile.target_protein)}g goal
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(proteinProgress, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Carbs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(nutrition?.total_carbs || 0)}g
                </p>
                <p className="text-xs text-gray-500">
                  of {Math.round(profile.target_carbs)}g goal
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(carbsProgress, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Fat</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(nutrition?.total_fat || 0)}g
                </p>
                <p className="text-xs text-gray-500">
                  of {Math.round(profile.target_fat)}g goal
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-yellow-100 to-amber-100 rounded-xl">
                <Droplets className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-500 to-amber-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(fatProgress, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Meals */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Today's Meals</h2>
              <Utensils className="w-6 h-6 text-orange-600" />
            </div>
            
            {todaysMeals.length > 0 ? (
              <div className="space-y-4">
                {['breakfast', 'lunch', 'dinner', 'snack'].map(mealType => {
                  const meal = todaysMeals.find(m => m.meal_type === mealType);
                  return (
                    <div key={mealType} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900 capitalize">{mealType}</p>
                        {meal ? (
                          <p className="text-sm text-gray-600">{meal.food_name}</p>
                        ) : (
                          <p className="text-sm text-gray-400">Not planned</p>
                        )}
                      </div>
                      <div className="text-right">
                        {meal ? (
                          <p className="text-sm font-medium text-gray-900">
                            {Math.round(meal.calories)} cal
                          </p>
                        ) : (
                          <p className="text-sm text-gray-400">-</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No meals planned for today</p>
                <a 
                  href="/meal-plan"
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium rounded-lg hover:from-orange-700 hover:to-red-700 transition-all duration-200"
                >
                  Plan Your Meals
                </a>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Quick Actions</h2>
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            
            <div className="space-y-4">
              <a 
                href="/meal-plan"
                className="flex items-center p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg hover:from-orange-100 hover:to-red-100 transition-all duration-200 group"
              >
                <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-200">
                  <Utensils className="w-5 h-5 text-orange-600" />
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">Plan Meals</p>
                  <p className="text-sm text-gray-600">Get AI recommendations</p>
                </div>
              </a>
              
              <a 
                href="/progress"
                className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg hover:from-blue-100 hover:to-cyan-100 transition-all duration-200 group"
              >
                <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-200">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">View Progress</p>
                  <p className="text-sm text-gray-600">Track your journey</p>
                </div>
              </a>
              
              <a 
                href="/profile"
                className="flex items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg hover:from-green-100 hover:to-emerald-100 transition-all duration-200 group"
              >
                <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-200">
                  <Target className="w-5 h-5 text-green-600" />
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">Update Goals</p>
                  <p className="text-sm text-gray-600">Adjust your targets</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
