import React from 'react';
import { RotateCcw, Clock } from 'lucide-react';

interface VersionHistorySliderProps {
  versions: string[];
  currentVersion: number;
  onVersionChange: (version: number) => void;
  onRevert: () => void;
}

export const VersionHistorySlider: React.FC<VersionHistorySliderProps> = ({
  versions,
  currentVersion,
  onVersionChange,
  onRevert
}) => {
  if (versions.length <= 1) {
    return null;
  }

  return (
    <div className="bg-surface border border-gray-200 rounded-lg p-4 w-80">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium flex items-center space-x-2">
          <Clock className="w-4 h-4" />
          <span>Version History</span>
        </h3>
        <button
          onClick={onRevert}
          className="btn-secondary text-xs py-1 px-2 flex items-center space-x-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Revert</span>
        </button>
      </div>

      <div className="space-y-2">
        <input
          type="range"
          min="0"
          max={versions.length - 1}
          value={currentVersion}
          onChange={(e) => onVersionChange(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-text-secondary">
          <span>Oldest</span>
          <span>Version {currentVersion + 1} of {versions.length}</span>
          <span>Latest</span>
        </div>
      </div>

      <div className="mt-4 space-y-2 max-h-32 overflow-y-auto">
        {versions.map((version, index) => (
          <div
            key={index}
            className={`text-xs p-2 rounded cursor-pointer transition-colors duration-base ${
              index === currentVersion
                ? 'bg-primary text-white'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
            onClick={() => onVersionChange(index)}
          >
            Version {index + 1} • {new Date().toLocaleString()}
          </div>
        ))}
      </div>
    </div>
  );
};