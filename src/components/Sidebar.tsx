import React, { useState } from 'react';
import { CommentThread } from './CommentThread';
import { VersionHistorySlider } from './VersionHistorySlider';
import { AIPromptInput } from './AIPromptInput';
import { CaptureButton } from './CaptureButton';
import { useAI } from '../hooks/useAI';
import { Comment } from '../types';
import { Users, MessageCircle, Clock, Sparkles, Image } from 'lucide-react';

interface SidebarProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
  activeUsers: string[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  comments,
  onAddComment,
  activeUsers
}) => {
  const [activeTab, setActiveTab] = useState<'comments' | 'history' | 'ai' | 'assets'>('comments');
  const [versions] = useState(['v1', 'v2', 'v3']);
  const [currentVersion, setCurrentVersion] = useState(2);
  const [aiResults, setAiResults] = useState<any>(null);
  
  const { generateSummary, extractDesignSpecs, isLoading } = useAI();

  const tabs = [
    { id: 'comments', icon: MessageCircle, label: 'Comments' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'ai', icon: Sparkles, label: 'AI' },
    { id: 'assets', icon: Image, label: 'Assets' },
  ];

  const handleGenerateSummary = async () => {
    try {
      const result = await generateSummary('canvas-data', comments.map(c => c.content));
      setAiResults(result);
    } catch (error) {
      console.error('Failed to generate summary:', error);
    }
  };

  const handleExtractSpecs = async () => {
    try {
      const result = await extractDesignSpecs('canvas-data');
      setAiResults(result);
    } catch (error) {
      console.error('Failed to extract specs:', error);
    }
  };

  const handleCapture = (type: 'screenshot' | 'upload' | 'url') => {
    // Mock capture functionality
    console.log('Capture type:', type);
    // In real implementation, would handle file upload, screenshot API, etc.
  };

  return (
    <div className="w-80 bg-surface border-l border-gray-200 flex flex-col">
      {/* Active Users */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2 mb-2">
          <Users className="w-4 h-4" />
          <span className="text-sm font-medium">Active Users ({activeUsers.length})</span>
        </div>
        <div className="flex -space-x-2">
          {activeUsers.map((user, index) => (
            <div
              key={user}
              className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium border-2 border-white"
              title={`User ${user}`}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as any)}
            className={`flex-1 p-3 text-xs font-medium transition-colors duration-base ${
              activeTab === id
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-gray-50'
            }`}
          >
            <Icon className="w-4 h-4 mx-auto mb-1" />
            <div>{label}</div>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'comments' && (
          <CommentThread
            comments={comments}
            onAddComment={onAddComment}
          />
        )}

        {activeTab === 'history' && (
          <VersionHistorySlider
            versions={versions}
            currentVersion={currentVersion}
            onVersionChange={setCurrentVersion}
            onRevert={() => console.log('Reverting to version', currentVersion)}
          />
        )}

        {activeTab === 'ai' && (
          <div className="space-y-4">
            <AIPromptInput
              onGenerateSummary={handleGenerateSummary}
              onExtractSpecs={handleExtractSpecs}
              isLoading={isLoading}
            />
            
            {aiResults && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-2">AI Results</h4>
                <div className="text-sm space-y-2">
                  {aiResults.summary && (
                    <div>
                      <strong>Summary:</strong>
                      <p className="text-text-secondary mt-1">{aiResults.summary}</p>
                    </div>
                  )}
                  {aiResults.colors && (
                    <div>
                      <strong>Colors:</strong>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {aiResults.colors.map((color: any, index: number) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div 
                              className="w-4 h-4 rounded border"
                              style={{ backgroundColor: color.value || color }}
                            />
                            <span className="text-xs">{color.name || color}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'assets' && (
          <div className="space-y-4">
            <CaptureButton onCapture={handleCapture} />
            <div className="text-sm text-text-secondary">
              No assets uploaded yet. Use the capture button to add screenshots, images, or recordings.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};