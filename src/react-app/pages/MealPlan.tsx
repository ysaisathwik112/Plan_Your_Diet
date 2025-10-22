import { useState } from 'react';
import { format, addDays, subDays } from 'date-fns';
import { useRecommendations, useMealPlans } from '@/react-app/hooks/useAPI';
import Navigation from '@/react-app/components/Navigation';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Utensils, 
  Plus,
  Sparkles,
  Clock,
  Users
} from 'lucide-react';
import type { FoodRecommendation } from '@/shared/types';

export default function MealPlan() {
  const [selectedDate, setSelectedDate] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  const [selectedMealType, setSelectedMealType] = useState<string>('');
  const [recommendations, setRecommendations] = useState<FoodRecommendation[]>([]);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);
  
  const { mealPlans, loading: mealsLoading, addMealPlan } = useMealPlans(selectedDate);
  const { getRecommendations } = useRecommendations();

  const handleDateChange = (direction: 'prev' | 'next') => {
    setSelectedDate(current => {
      const currentDate = new Date(current);
      return format(direction === 'next' ? addDays(currentDate, 1) : subDays(currentDate, 1), 'yyyy-MM-dd');
    });
  };

  const handleGetRecommendations = async (mealType: string) => {
    setSelectedMealType(mealType);
    setIsLoadingRecommendations(true);
    
    try {
      const recs = await getRecommendations(selectedDate, mealType);
      setRecommendations(recs);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
    } finally {
      setIsLoadingRecommendations(false);
    }
  };

  const handleAddMeal = async (foodId: number, quantity: number) => {
    try {
      await addMealPlan({
        date: selectedDate,
        mealType: selectedMealType,
        foodId,
        quantity
      });
      setRecommendations([]);
      setSelectedMealType('');
    } catch (error) {
      console.error('Failed to add meal:', error);
    }
  };

  const mealTypes = [
    { key: 'breakfast', name: 'Breakfast', icon: '🌅' },
    { key: 'lunch', name: 'Lunch', icon: '☀️' },
    { key: 'dinner', name: 'Dinner', icon: '🌙' },
    { key: 'snack', name: 'Snack', icon: '🍎' }
  ];

  const todaysMeals = mealPlans.filter(meal => meal.plan_date === selectedDate);

  if (mealsLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen relative"
         style={{
           backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.9), rgba(254, 242, 242, 0.9)), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920')`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Calendar className="w-8 h-8 text-orange-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Meal Planner</h1>
          </div>
          <p className="text-gray-600">
            Plan your South Indian meals with AI-powered recommendations
          </p>
        </div>

        {/* Date Selector */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-orange-100">
          <div className="flex items-center justify-between">
            <button
              onClick={() => handleDateChange('prev')}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-900">
                {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}
              </h2>
              <p className="text-sm text-gray-600">
                {selectedDate === format(new Date(), 'yyyy-MM-dd') ? 'Today' : 
                 selectedDate === format(addDays(new Date(), 1), 'yyyy-MM-dd') ? 'Tomorrow' :
                 selectedDate === format(subDays(new Date(), 1), 'yyyy-MM-dd') ? 'Yesterday' : ''}
              </p>
            </div>
            
            <button
              onClick={() => handleDateChange('next')}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Meal Planning */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Utensils className="w-6 h-6 text-orange-600 mr-2" />
              Plan Your Meals
            </h2>
            
            {mealTypes.map((mealType) => {
              const existingMeal = todaysMeals.find(meal => meal.meal_type === mealType.key);
              
              return (
                <div key={mealType.key} className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{mealType.icon}</span>
                      <h3 className="text-lg font-semibold text-gray-900">{mealType.name}</h3>
                    </div>
                    
                    {!existingMeal && (
                      <button
                        onClick={() => handleGetRecommendations(mealType.key)}
                        disabled={isLoadingRecommendations}
                        className="flex items-center px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium rounded-lg hover:from-orange-700 hover:to-red-700 transition-all duration-200 disabled:opacity-50"
                      >
                        {isLoadingRecommendations && selectedMealType === mealType.key ? (
                          <>
                            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                            Loading...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 mr-2" />
                            Get AI Suggestions
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  
                  {existingMeal ? (
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{existingMeal.food_name}</p>
                          <p className="text-sm text-gray-600">
                            {existingMeal.quantity}g • {Math.round(existingMeal.calories)} calories
                          </p>
                        </div>
                        {existingMeal.image_url && (
                          <img 
                            src={existingMeal.image_url} 
                            alt={existingMeal.food_name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">No meal planned</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Recommendations */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Sparkles className="w-6 h-6 text-orange-600 mr-2" />
              AI Recommendations
            </h2>
            
            {selectedMealType && recommendations.length > 0 ? (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-4 mb-4">
                  <p className="text-orange-800 font-medium">
                    Recommendations for {selectedMealType}
                  </p>
                </div>
                
                {recommendations.map((food, index) => (
                  <div key={food.id} className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 mr-2">{food.name}</h3>
                          <span className="inline-flex items-center px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                            #{index + 1} Match
                          </span>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3">{food.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="w-4 h-4 mr-1" />
                            {food.preparation_time || 30} mins
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Users className="w-4 h-4 mr-1" />
                            {food.difficulty_level || 'medium'}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-lg font-bold text-orange-600">
                              {Math.round(food.calories_for_portion)} calories
                            </p>
                            <p className="text-xs text-gray-500">
                              {food.recommended_portion}g portion
                            </p>
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>Protein: {Math.round((food.protein_per_100g * food.recommended_portion) / 100)}g</p>
                            <p>Carbs: {Math.round((food.carbs_per_100g * food.recommended_portion) / 100)}g</p>
                            <p>Fat: {Math.round((food.fat_per_100g * food.recommended_portion) / 100)}g</p>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => handleAddMeal(food.id, food.recommended_portion)}
                          className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200"
                        >
                          Add to Meal Plan
                        </button>
                      </div>
                      
                      {food.image_url && (
                        <img 
                          src={food.image_url} 
                          alt={food.name}
                          className="w-24 h-24 rounded-lg object-cover ml-4"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center border border-orange-100">
                <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Personalized Recommendations</h3>
                <p className="text-gray-600">
                  Click "Get AI Suggestions" for any meal to see personalized South Indian food recommendations based on your goals and preferences.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
