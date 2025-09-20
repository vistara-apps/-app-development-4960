import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { Comment } from '../types';

interface CommentThreadProps {
  comments: Comment[];
  onAddComment: (content: string, x?: number, y?: number) => void;
  onClose?: () => void;
  position?: { x: number; y: number };
}

export const CommentThread: React.FC<CommentThreadProps> = ({
  comments,
  onAddComment,
  onClose,
  position
}) => {
  const [newComment, setNewComment] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment, position?.x, position?.y);
      setNewComment('');
    }
  };

  if (position && !isExpanded) {
    return (
      <div
        className="absolute z-20 cursor-pointer"
        style={{ left: position.x, top: position.y }}
        onClick={() => setIsExpanded(true)}
      >
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-lg border-2 border-white">
          <MessageCircle className="w-4 h-4 text-white" />
        </div>
        {comments.length > 0 && (
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-xs text-white">{comments.length}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`bg-surface border border-gray-200 rounded-lg shadow-modal p-4 w-80 ${
        position ? 'absolute z-30' : ''
      }`}
      style={position ? { left: position.x + 40, top: position.y } : {}}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium flex items-center space-x-2">
          <MessageCircle className="w-4 h-4" />
          <span>Comments ({comments.length})</span>
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors duration-base"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-3 max-h-60 overflow-y-auto mb-3">
        {comments.map((comment) => (
          <div key={comment.commentId} className="border-b border-gray-100 pb-2">
            <div className="text-xs text-text-secondary mb-1">
              User {comment.authorId} • {new Date(comment.timestamp).toLocaleString()}
            </div>
            <div className="text-sm">{comment.content}</div>
          </div>
        ))}
        {comments.length === 0 && (
          <div className="text-sm text-text-secondary text-center py-4">
            No comments yet. Add the first one!
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 input-field text-sm"
        />
        <button
          type="submit"
          disabled={!newComment.trim()}
          className="btn-primary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};