import { Loader2 } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative"
         style={{
           backgroundImage: `linear-gradient(rgba(255, 247, 237, 0.9), rgba(254, 242, 242, 0.9)), url('https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1920')`,
           backgroundSize: 'cover',
           backgroundPosition: 'center'
         }}>
      <div className="animate-spin">
        <Loader2 className="w-12 h-12 text-orange-600" />
      </div>
      <p className="mt-4 text-lg text-orange-700 font-medium">Loading...</p>
    </div>
  );
}
