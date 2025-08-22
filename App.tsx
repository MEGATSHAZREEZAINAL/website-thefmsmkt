import React, { useState, useCallback } from 'react';
import type { GeneratedContent } from './types';
import { generateMarketingContent } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductInputForm from './components/ProductInputForm';
import GenerationResult from './components/GenerationResult';

const App: React.FC = () => {
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (productDescription: string) => {
    if (!productDescription.trim()) {
      setError('Please enter a product description.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const result = await generateMarketingContent(productDescription);
      setGeneratedContent(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex flex-col items-center">
        <div className="w-full max-w-4xl">
          <p className="text-center text-lg text-slate-400 mb-8">
            Describe your product below, and our AI will craft compelling marketing copy and a stunning visual to match.
          </p>
          
          <ProductInputForm onSubmit={handleGenerate} isLoading={isLoading} />
          
          <div className="mt-12">
            <GenerationResult
              isLoading={isLoading}
              error={error}
              content={generatedContent}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
