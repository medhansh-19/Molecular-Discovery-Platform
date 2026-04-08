import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      <div className="relative">
        <Loader2 className="w-16 h-16 text-cyan-400 animate-spin" />
        <div className="absolute inset-0 blur-xl bg-cyan-400/30 animate-pulse"></div>
      </div>
      <p className="text-white/70 text-lg animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
