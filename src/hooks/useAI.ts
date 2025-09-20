import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSummary = async (canvasData: string, comments: string[]) => {
    setIsLoading(true);
    setError(null);

    try {
      // Mock AI response for demonstration
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockSummary = {
        summary: "The design iteration focuses on improving user navigation with a new sidebar layout. Key changes include: 1) Moved primary navigation to the left sidebar, 2) Added quick action buttons, 3) Implemented a cleaner color scheme with better contrast ratios.",
        keyDecisions: [
          "Sidebar navigation for better space utilization",
          "Improved color contrast for accessibility",
          "Simplified button hierarchy"
        ],
        designSpecs: {
          colors: ["#3B82F6", "#EF4444", "#10B981"],
          typography: "Inter, 16px base font size",
          spacing: "8px grid system",
          components: ["Primary Button", "Navigation Menu", "Input Field"]
        }
      };

      return mockSummary;
    } catch (err) {
      setError('Failed to generate AI summary');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const extractDesignSpecs = async (canvasData: string) => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockSpecs = {
        colors: [
          { name: "Primary", value: "#3B82F6", usage: "Buttons, links" },
          { name: "Secondary", value: "#6B7280", usage: "Text, borders" },
          { name: "Success", value: "#10B981", usage: "Success states" }
        ],
        typography: [
          { element: "Heading 1", size: "32px", weight: "600" },
          { element: "Body", size: "16px", weight: "400" },
          { element: "Caption", size: "14px", weight: "500" }
        ],
        spacing: [
          { name: "Small", value: "8px" },
          { name: "Medium", value: "16px" },
          { name: "Large", value: "32px" }
        ]
      };

      return mockSpecs;
    } catch (err) {
      setError('Failed to extract design specifications');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    generateSummary,
    extractDesignSpecs,
    isLoading,
    error
  };
};