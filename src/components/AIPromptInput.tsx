import React, { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';

interface AIPromptInputProps {
  onGenerateSummary: () => void;
  onExtractSpecs: () => void;
  isLoading: boolean;
}

export const AIPromptInput: React.FC<AIPromptInputProps> = ({
  onGenerateSummary,
  onExtractSpecs,
  isLoading
}) => {
  const [prompt, setPrompt] = useState('');
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className="bg-surface border border-gray-200 rounded-lg p-4 w-80">
      <div className="flex items-center space-x-2 mb-3">
        <Sparkles className="w-5 h-5 text-accent" />
        <h3 className="text-sm font-medium">AI Assistant</h3>
      </div>

      <div className="space-y-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask AI to analyze your design, extract specifications, or generate insights..."
          className="w-full h-20 input-field text-sm resize-none"
        />

        <div className="flex space-x-2">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="flex-1 btn-secondary text-sm py-2"
          >
            Quick Actions
          </button>
          <button
            disabled={isLoading}
            className="btn-primary p-2 disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>

        {showOptions && (
          <div className="space-y-2 pt-2 border-t border-gray-200">
            <button
              onClick={onGenerateSummary}
              disabled={isLoading}
              className="w-full text-left text-sm p-2 rounded hover:bg-gray-50 disabled:opacity-50 transition-colors duration-base"
            >
              📝 Generate Design Summary
            </button>
            <button
              onClick={onExtractSpecs}
              disabled={isLoading}
              className="w-full text-left text-sm p-2 rounded hover:bg-gray-50 disabled:opacity-50 transition-colors duration-base"
            >
              🎨 Extract Design Specifications
            </button>
            <button
              disabled={isLoading}
              className="w-full text-left text-sm p-2 rounded hover:bg-gray-50 disabled:opacity-50 transition-colors duration-base"
            >
              💡 Suggest Improvements
            </button>
          </div>
        )}
      </div>
    </div>
  );
};