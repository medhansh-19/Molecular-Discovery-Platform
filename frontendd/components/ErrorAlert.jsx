import { AlertCircle, XCircle } from 'lucide-react';

const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className="glass-card p-4 border-2 border-red-500/50 bg-red-500/10 mb-6">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-bold text-lg text-red-300 mb-1">Error</h3>
          <p className="text-white/80">{message}</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
            <XCircle className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
