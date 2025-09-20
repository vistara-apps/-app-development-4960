import React, { useEffect, useState } from 'react';
import { useCanvas } from '../hooks/useCanvas';
import { useSocket } from '../hooks/useSocket';
import { Comment } from '../types';
import { CommentThread } from './CommentThread';

interface CanvasProps {
  tool: string;
  color: string;
  strokeWidth: number;
  onToolChange: (tool: 'pen' | 'rect' | 'circle' | 'text') => void;
  onColorChange: (color: string) => void;
  onStrokeWidthChange: (width: number) => void;
  onClear: () => void;
}

export const Canvas: React.FC<CanvasProps> = ({
  tool,
  color,
  strokeWidth,
  onToolChange,
  onColorChange,
  onStrokeWidthChange,
  onClear
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [activeComment, setActiveComment] = useState<{ x: number; y: number } | null>(null);
  const { emitDrawingEvent } = useSocket('canvas-room-1');

  const {
    canvasRef,
    startDrawing,
    draw,
    stopDrawing,
    addShape,
    clearCanvas
  } = useCanvas((event) => {
    emitDrawingEvent(event);
  });

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Double click to add comment
    if (event.detail === 2) {
      setActiveComment({ x, y });
    }

    // Add shapes with single click
    if (tool === 'rect' || tool === 'circle') {
      addShape(tool, x, y);
    }
  };

  const handleAddComment = (content: string, x?: number, y?: number) => {
    const newComment: Comment = {
      commentId: Date.now().toString(),
      canvasId: 'canvas-1',
      authorId: 'current-user',
      content,
      timestamp: new Date().toISOString(),
      x: x || activeComment?.x,
      y: y || activeComment?.y,
    };

    setComments(prev => [...prev, newComment]);
    setActiveComment(null);
  };

  const handleClearCanvas = () => {
    clearCanvas();
    onClear();
  };

  // Set canvas properties when they change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;
    
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = strokeWidth;
  }, [color, strokeWidth]);

  return (
    <div className="relative flex-1 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full bg-white cursor-crosshair"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onClick={handleCanvasClick}
      />

      {/* Comment markers */}
      {comments.map((comment) => (
        comment.x && comment.y && (
          <CommentThread
            key={comment.commentId}
            comments={comments.filter(c => c.x === comment.x && c.y === comment.y)}
            onAddComment={handleAddComment}
            position={{ x: comment.x, y: comment.y }}
          />
        )
      ))}

      {/* Active comment input */}
      {activeComment && (
        <CommentThread
          comments={[]}
          onAddComment={handleAddComment}
          onClose={() => setActiveComment(null)}
          position={activeComment}
        />
      )}

      {/* Canvas instructions */}
      <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-sm border border-gray-200 rounded-lg p-3 text-sm text-text-secondary">
        <div className="space-y-1">
          <div>• Click and drag to draw</div>
          <div>• Double-click to add comments</div>
          <div>• Use toolbar to change tools</div>
        </div>
      </div>
    </div>
  );
};