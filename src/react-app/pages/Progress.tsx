import { useState, useEffect } from 'react';
import { format, subDays } from 'date-fns';
import { useProfile } from '@/react-app/hooks/useAPI';
import Navigation from '@/react-app/components/Navigation';
import LoadingSpinner from '@/react-app/components/LoadingSpinner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  TrendingUp, 
  Calendar, 
  Target,
  Award,
  Flame,
  Zap,
  Activity,
  
} from 'lucide-react';

interface ProgressData {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  weight?: number;
}

export default function Progress() {
  const { profile, loading: profileLoading } = useProfile();
  const [progressData, setProgressData] = useState<ProgressData[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState(7); // days

  useEffect(() => {
    const fetchProgressData = async () => {
      setLoading(true);
      try {
        const promises = [];
        
        
        for (let i = 0; i < timeRange; i++) {
          const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
          promises.push(
            fetch(`/api/nutrition/daily?date=${date}`)
              .then(res => res.json())
              .then(data => ({
                date,
                calories: data.total_calories || 0,
                protein: data.total_protein || 0,
                carbs: data.total_carbs || 0,
                fat: data.total_fat || 0,
                weight: data.weight_recorded
              }))
          );
        }
        
        const results = await Promise.all(promises);
        setProgressData(results.reverse());
      } catch (error) {
        console.error('Failed to fetch progress data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgressData();
  }, [timeRange]);

  if (profileLoading || loading) {
    return <LoadingSpinner />;
  }

  if (!profile) {
    return (
      <div className="min-h-screen relative"
           style={{
             backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.9), rgba(254, 242, 242, 0.9)), url('https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1920')`,
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             backgroundAttachment: 'fixed'
           }}>
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Target className="w-16 h-16 text-orange-600 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile Required</h2>
            <p className="text-gray-600 mb-6">
              Complete your profile to view progress tracking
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

  const avgCalories = progressData.length > 0 ? 
    progressData.reduce((sum, day) => sum + day.calories, 0) / progressData.length : 0;
  
  const avgProtein = progressData.length > 0 ? 
    progressData.reduce((sum, day) => sum + day.protein, 0) / progressData.length : 0;

  const calorieAchievement = (avgCalories / profile.target_calories) * 100;
  const proteinAchievement = (avgProtein / profile.target_protein) * 100;

  return (
    <div className="min-h-screen relative"
         style={{
           backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.9), rgba(254, 242, 242, 0.9)), url('https://images.unsplash.com/photo-1574484284002-952d92456975?w=1920')`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-4">
                <TrendingUp className="w-8 h-8 text-orange-600 mr-3" />
                <h1 className="text-3xl font-bold text-gray-900">Progress Tracking</h1>
              </div>
              <p className="text-gray-600">
                Monitor your nutrition journey and health goals
              </p>
            </div>
            
            <div className="flex space-x-2">
              {[7, 14, 30].map((days) => (
                <button
                  key={days}
                  onClick={() => setTimeRange(days)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    timeRange === days
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-orange-50 border border-gray-200'
                  }`}
                >
                  {days} days
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Daily Calories</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(avgCalories)}
                </p>
                <p className="text-xs text-gray-500">
                  Target: {profile.target_calories}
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
                  style={{ width: `${Math.min(calorieAchievement, 100)}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {Math.round(calorieAchievement)}% of target
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Daily Protein</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(avgProtein)}g
                </p>
                <p className="text-xs text-gray-500">
                  Target: {Math.round(profile.target_protein)}g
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
                  style={{ width: `${Math.min(proteinAchievement, 100)}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {Math.round(proteinAchievement)}% of target
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Goal Progress</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round((calorieAchievement + proteinAchievement) / 2)}%
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {profile.goal.replace('_', ' ')}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Days</p>
                <p className="text-2xl font-bold text-gray-900">
                  {progressData.filter(day => day.calories > 0).length}
                </p>
                <p className="text-xs text-gray-500">
                  of {timeRange} days
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calorie Trend */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Calorie Trend</h2>
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => format(new Date(value), 'MMM d')}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    labelFormatter={(value) => format(new Date(value), 'MMM d, yyyy')}
                    formatter={(value: number) => [`${Math.round(value)} cal`, 'Calories']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="calories" 
                    stroke="url(#calorieGradient)"
                    strokeWidth={3}
                    dot={{ fill: '#ea580c', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, fill: '#ea580c' }}
                  />
                  <defs>
                    <linearGradient id="calorieGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ea580c" />
                      <stop offset="100%" stopColor="#dc2626" />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 p-3 bg-orange-50 rounded-lg">
              <p className="text-sm text-orange-800">
                Target: {profile.target_calories} calories/day
              </p>
            </div>
          </div>

          {/* Macronutrient Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-orange-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Macronutrient Trends</h2>
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => format(new Date(value), 'MMM d')}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    labelFormatter={(value) => format(new Date(value), 'MMM d, yyyy')}
                  />
                  <Bar dataKey="protein" fill="#3b82f6" name="Protein (g)" />
                  <Bar dataKey="carbs" fill="#10b981" name="Carbs (g)" />
                  <Bar dataKey="fat" fill="#f59e0b" name="Fat (g)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="text-center p-2 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2" />
                  <span className="text-sm font-medium text-gray-700">Protein</span>
                </div>
                <p className="text-xs text-gray-600">Target: {Math.round(profile.target_protein)}g</p>
              </div>
              <div className="text-center p-2 bg-green-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                  <span className="text-sm font-medium text-gray-700">Carbs</span>
                </div>
                <p className="text-xs text-gray-600">Target: {Math.round(profile.target_carbs)}g</p>
              </div>
              <div className="text-center p-2 bg-yellow-50 rounded-lg">
                <div className="flex items-center justify-center mb-1">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2" />
                  <span className="text-sm font-medium text-gray-700">Fat</span>
                </div>
                <p className="text-xs text-gray-600">Target: {Math.round(profile.target_fat)}g</p>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-orange-100">
          <div className="flex items-center mb-6">
            <Award className="w-6 h-6 text-orange-600 mr-2" />
            <h2 className="text-xl font-bold text-gray-900">Achievements</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-lg border-2 ${
              calorieAchievement >= 80 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="flex items-center mb-2">
                <Flame className={`w-5 h-5 mr-2 ${calorieAchievement >= 80 ? 'text-green-600' : 'text-gray-400'}`} />
                <span className="font-medium text-gray-900">Calorie Consistency</span>
              </div>
              <p className="text-sm text-gray-600">
                {calorieAchievement >= 80 ? 'Great job staying close to your calorie targets!' : 'Keep working on hitting your daily calorie goals'}
              </p>
            </div>
            
            <div className={`p-4 rounded-lg border-2 ${
              proteinAchievement >= 80 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="flex items-center mb-2">
                <Zap className={`w-5 h-5 mr-2 ${proteinAchievement >= 80 ? 'text-green-600' : 'text-gray-400'}`} />
                <span className="font-medium text-gray-900">Protein Power</span>
              </div>
              <p className="text-sm text-gray-600">
                {proteinAchievement >= 80 ? 'Excellent protein intake for your goals!' : 'Try to include more protein-rich South Indian foods'}
              </p>
            </div>
            
            <div className={`p-4 rounded-lg border-2 ${
              progressData.filter(day => day.calories > 0).length >= Math.floor(timeRange * 0.8) ? 
              'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="flex items-center mb-2">
                <Calendar className={`w-5 h-5 mr-2 ${
                  progressData.filter(day => day.calories > 0).length >= Math.floor(timeRange * 0.8) ? 
                  'text-green-600' : 'text-gray-400'
                }`} />
                <span className="font-medium text-gray-900">Tracking Streak</span>
              </div>
              <p className="text-sm text-gray-600">
                {progressData.filter(day => day.calories > 0).length >= Math.floor(timeRange * 0.8) ? 
                'Fantastic tracking consistency!' : 'Try to log your meals more regularly'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
