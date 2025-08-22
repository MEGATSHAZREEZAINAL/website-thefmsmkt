import React from 'react';
import type { GeneratedContent } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface GenerationResultProps {
  isLoading: boolean;
  error: string | null;
  content: GeneratedContent | null;
}

const GenerationResult: React.FC<GenerationResultProps> = ({ isLoading, error, content }) => {
  if (isLoading) {
    return <LoadingSpinner message="Our AI is crafting your content... this may take a moment." />;
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-red-900/20 border border-red-500 rounded-lg">
        <h3 className="text-xl font-semibold text-red-400">An Error Occurred</h3>
        <p className="text-red-300 mt-2">{error}</p>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="text-center p-8 bg-slate-800/50 border-2 border-dashed border-slate-700 rounded-lg">
        <h3 className="text-xl font-semibold text-slate-400">Your results will appear here</h3>
        <p className="text-slate-500 mt-2">Enter a product description above to get started.</p>
      </div>
    );
  }

  const [headline, ...descriptionParts] = content.marketingCopy.split('\n');
  const description = descriptionParts.filter(line => line.trim() !== '').join('\n');

  return (
    <div className="bg-slate-800/50 p-6 md:p-8 rounded-xl shadow-2xl ring-1 ring-slate-700 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <div className="w-full h-auto aspect-square bg-slate-700 rounded-lg overflow-hidden flex items-center justify-center">
          <img 
            src={content.imageUrl} 
            alt="AI-generated product visual"
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="flex flex-col justify-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{headline}</h2>
            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{description}</p>
        </div>
      </div>
    </div>
  );
};

// Add a simple fade-in animation to tailwind config if possible, or define here.
// Since we can't edit tailwind.config.js, we'll rely on a simple CSS animation in a style tag for this component, which is not ideal but works in this context.
// Better yet, let's use tailwind classes.
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
`;
document.head.appendChild(style);


export default GenerationResult;
