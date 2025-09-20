import React from 'react';
import { Pen, Square, Circle, Type, Eraser, Download, Upload } from 'lucide-react';

interface CanvasToolbarProps {
  tool: string;
  onToolChange: (tool: 'pen' | 'rect' | 'circle' | 'text') => void;
  color: string;
  onColorChange: (color: string) => void;
  strokeWidth: number;
  onStrokeWidthChange: (width: number) => void;
  onClear: () => void;
  onUpload: () => void;
}

export const CanvasToolbar: React.FC<CanvasToolbarProps> = ({
  tool,
  onToolChange,
  color,
  onColorChange,
  strokeWidth,
  onStrokeWidthChange,
  onClear,
  onUpload
}) => {
  const tools = [
    { id: 'pen', icon: Pen, label: 'Pen' },
    { id: 'rect', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'text', icon: Type, label: 'Text' },
  ];

  const colors = [
    '#000000', '#FF0000', '#00FF00', '#0000FF',
    '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500'
  ];

  return (
    <div className="w-16 lg:w-64 bg-surface border-r border-gray-200 flex flex-col p-4 space-y-4">
      {/* Tools */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-text-secondary hidden lg:block">Tools</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {tools.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onToolChange(id as any)}
              className={`p-3 rounded-md border transition-all duration-base flex items-center justify-center lg:justify-start lg:space-x-2 ${
                tool === id
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white border-gray-300 hover:bg-gray-50'
              }`}
              title={label}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden lg:inline text-sm">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-text-secondary hidden lg:block">Colors</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => onColorChange(c)}
              className={`w-8 h-8 rounded-md border-2 transition-all duration-base ${
                color === c ? 'border-gray-400 scale-110' : 'border-gray-300'
              }`}
              style={{ backgroundColor: c }}
              title={c}
            />
          ))}
        </div>
        <div className="hidden lg:block">
          <input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-full h-8 rounded border border-gray-300"
          />
        </div>
      </div>

      {/* Stroke Width */}
      <div className="space-y-2 hidden lg:block">
        <h3 className="text-sm font-medium text-text-secondary">Stroke Width</h3>
        <input
          type="range"
          min="1"
          max="20"
          value={strokeWidth}
          onChange={(e) => onStrokeWidthChange(Number(e.target.value))}
          className="w-full"
        />
        <div className="text-xs text-text-secondary text-center">{strokeWidth}px</div>
      </div>

      {/* Actions */}
      <div className="space-y-2 pt-4 border-t border-gray-200">
        <button
          onClick={onUpload}
          className="w-full btn-secondary flex items-center justify-center lg:justify-start lg:space-x-2"
        >
          <Upload className="w-4 h-4" />
          <span className="hidden lg:inline">Upload</span>
        </button>
        <button
          onClick={onClear}
          className="w-full btn-secondary flex items-center justify-center lg:justify-start lg:space-x-2"
        >
          <Eraser className="w-4 h-4" />
          <span className="hidden lg:inline">Clear</span>
        </button>
      </div>
    </div>
  );
};