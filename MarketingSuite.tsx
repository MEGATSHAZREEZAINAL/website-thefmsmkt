import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductInputForm from './components/ProductInputForm';
import GenerationResult from './components/GenerationResult';
import { generateMarketingContent } from './services/geminiService';
import type { GeneratedContent } from './types';

interface MarketingSuiteProps {
  onBack: () => void;
}

const MarketingSuite: React.FC<MarketingSuiteProps> = ({ onBack }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState<GeneratedContent | null>(null);

  const handleSubmit = async (description: string) => {
    setIsLoading(true);
    setError(null);
    setContent(null);
    try {
      const result = await generateMarketingContent(description);
      setContent(result);
    } catch (e: any) {
      setError(e.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col">
      <Header onBack={onBack} />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              AI Marketing Content Generator
            </h2>
            <p className="text-slate-400 mt-2">
              Describe your product, and let Gemini generate compelling marketing copy and a professional product image for you.
            </p>
          </div>
          <div className="space-y-8">
            <ProductInputForm onSubmit={handleSubmit} isLoading={isLoading} />
            <GenerationResult isLoading={isLoading} error={error} content={content} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MarketingSuite;
