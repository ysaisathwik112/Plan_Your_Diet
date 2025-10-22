import { useEffect, useState } from "react";
import { useAuth } from "@getmocha/users-service/react";
import { Navigate } from "react-router";
import { ChefHat, CheckCircle, XCircle } from "lucide-react";

export default function AuthCallback() {
  const { exchangeCodeForSessionToken, user } = useAuth();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        await exchangeCodeForSessionToken();
        setStatus('success');
      } catch (err) {
        console.error('Authentication failed:', err);
        setStatus('error');
        setError('Authentication failed. Please try again.');
      }
    };

    handleCallback();
  }, [exchangeCodeForSessionToken]);

  if (user && status === 'success') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4"
         style={{
           backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.95), rgba(254, 242, 242, 0.95)), url('https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1920')`,
           backgroundSize: 'cover',
           backgroundPosition: 'center'
         }}>
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center border border-orange-100">
        <div className="flex items-center justify-center mb-6">
          <ChefHat className="w-12 h-12 text-orange-600 mr-3" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Plan your Diet
          </h1>
        </div>

        {status === 'loading' && (
          <div className="space-y-4">
            <div className="animate-spin w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full mx-auto" />
            <h2 className="text-xl font-semibold text-gray-900">Signing you in...</h2>
            <p className="text-gray-600">Please wait while we complete your authentication</p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-4">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
            <h2 className="text-xl font-semibold text-gray-900">Success!</h2>
            <p className="text-gray-600">You're being redirected to your dashboard...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4">
            <XCircle className="w-12 h-12 text-red-600 mx-auto" />
            <h2 className="text-xl font-semibold text-gray-900">Authentication Failed</h2>
            <p className="text-gray-600">{error}</p>
            <a 
              href="/login"
              className="inline-block px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-xl hover:from-orange-700 hover:to-red-700 transition-all duration-200"
            >
              Try Again
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
