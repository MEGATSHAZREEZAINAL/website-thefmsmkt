import React from 'react';

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message }) => {
  return (
    <div className="text-center p-8 space-y-4">
      <div className="flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-t-transparent border-cyan-400 rounded-full animate-spin"></div>
      </div>
      {message && <p className="text-slate-400">{message}</p>}
    </div>
  );
};
