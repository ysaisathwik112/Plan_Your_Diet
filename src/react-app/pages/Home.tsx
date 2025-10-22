import { useAuth } from "@getmocha/users-service/react";
import { Navigate } from "react-router";
import { useEffect, useRef } from "react";
import { ChefHat, Target, TrendingUp, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  const { user, isPending } = useAuth();
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'auto';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen relative"
         style={{
           backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.9), rgba(254, 242, 242, 0.9), rgba(254, 249, 195, 0.9)), url('https://mocha-cdn.com/019a09e5-b07a-7ba4-9f40-173a7eb0418b/hero-background.jpg')`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=1920')`
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center">
            <div className="flex items-center justify-center mb-8">
              <ChefHat className="w-16 h-16 text-orange-600 mr-4" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Plan your Diet
              </h1>
            </div>
            
            <p className="text-2xl text-gray-700 mb-8 max-w-3xl mx-auto font-medium">
              AI-Powered Personalized Diet Control for Authentic South Indian Cuisine
            </p>
            
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
              Discover healthy meal plans tailored to your goals with traditional foods from 
              Andhra Pradesh, Telangana, Kerala, Karnataka, and Tamil Nadu
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/login"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white text-lg font-semibold rounded-xl hover:from-orange-700 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              
              <button 
                onClick={scrollToFeatures}
                className="inline-flex items-center px-8 py-4 border-2 border-orange-600 text-orange-600 text-lg font-semibold rounded-xl hover:bg-orange-50 transition-all duration-200"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div ref={featuresRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Plan your Diet?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Combining traditional South Indian cuisine wisdom with modern AI nutrition science
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <Sparkles className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Powered Recommendations</h3>
              <p className="text-gray-600">
                Smart meal suggestions based on your health goals, preferences, and nutritional needs
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <ChefHat className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Authentic South Indian Foods</h3>
              <p className="text-gray-600">
                Extensive database of traditional dishes from all five South Indian states
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <Target className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Personalized Goals</h3>
              <p className="text-gray-600">
                <strong>Weight Loss & Weight Gain Support</strong> - Customized meal plans for your specific goals
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Progress Tracking</h3>
              <p className="text-gray-600">
                Monitor your nutrition intake, calorie goals, and health progress over time
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Foods Showcase */}
      <div className="py-24 bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Celebrate Regional Diversity
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From Kerala's coconut-rich curries to Andhra's spicy biryanis
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { name: 'Tamil Nadu', dish: 'Idli & Sambar', image: 'https://mocha-cdn.com/019a09e5-b07a-7ba4-9f40-173a7eb0418b/idli-sambar.jpg' },
              { name: 'Kerala', dish: 'Fish Curry & Rice', image: 'https://mocha-cdn.com/019a09e5-b07a-7ba4-9f40-173a7eb0418b/kerala-fish-curry.jpg' },
              { name: 'Karnataka', dish: 'Bisi Bele Bath', image: 'https://mocha-cdn.com/019a09e5-b07a-7ba4-9f40-173a7eb0418b/bisi-bele-bath.jpg' },
              { name: 'Andhra Pradesh', dish: 'Hyderabadi Biryani', image: 'https://mocha-cdn.com/019a09e5-b07a-7ba4-9f40-173a7eb0418b/hyderabadi-biryani.jpg' },
              { name: 'Telangana', dish: 'Gongura Mutton', image: 'https://mocha-cdn.com/019a09e5-b07a-7ba4-9f40-173a7eb0418b/gongura-mutton.jpg' }
            ].map((region, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200 transform hover:scale-105">
                <img 
                  src={region.image} 
                  alt={region.dish}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{region.name}</h3>
                  <p className="text-gray-600 text-sm">{region.dish}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Health?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join thousands who are achieving their health goals with traditional South Indian cuisine
          </p>
          <a 
            href="/login"
            className="inline-flex items-center px-8 py-4 bg-white text-orange-600 text-lg font-semibold rounded-xl hover:bg-orange-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
