import React, { useState } from 'react';
import { Camera, Upload, Link } from 'lucide-react';

interface CaptureButtonProps {
  onCapture: (type: 'screenshot' | 'upload' | 'url') => void;
}

export const CaptureButton: React.FC<CaptureButtonProps> = ({ onCapture }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="btn-primary flex items-center space-x-2"
      >
        <Camera className="w-4 h-4" />
        <span className="hidden sm:inline">Capture</span>
      </button>

      {showMenu && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-surface border border-gray-200 rounded-lg shadow-modal py-2 z-50">
          <button
            onClick={() => {
              onCapture('screenshot');
              setShowMenu(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-2"
          >
            <Camera className="w-4 h-4" />
            <span>Take Screenshot</span>
          </button>
          <button
            onClick={() => {
              onCapture('upload');
              setShowMenu(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload File</span>
          </button>
          <button
            onClick={() => {
              onCapture('url');
              setShowMenu(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center space-x-2"
          >
            <Link className="w-4 h-4" />
            <span>From URL</span>
          </button>
        </div>
      )}
    </div>
  );
};