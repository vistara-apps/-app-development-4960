import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { CanvasToolbar } from './components/CanvasToolbar';
import { Canvas } from './components/Canvas';
import { Sidebar } from './components/Sidebar';
import { Comment } from './types';

function App() {
  const [tool, setTool] = useState<'pen' | 'rect' | 'circle' | 'text'>('pen');
  const [color, setColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [comments, setComments] = useState<Comment[]>([
    {
      commentId: '1',
      canvasId: 'canvas-1',
      authorId: 'user1',
      content: 'This looks great! Consider making the header slightly larger.',
      timestamp: new Date().toISOString(),
      x: 100,
      y: 50
    },
    {
      commentId: '2',
      canvasId: 'canvas-1',
      authorId: 'user2',
      content: 'The color scheme works well with our brand guidelines.',
      timestamp: new Date().toISOString()
    }
  ]);

  const user = {
    username: 'John Designer',
    subscriptionTier: 'pro'
  };

  const activeUsers = ['user1', 'user2', 'user3'];

  const handleAddComment = (content: string) => {
    const newComment: Comment = {
      commentId: Date.now().toString(),
      canvasId: 'canvas-1',
      authorId: 'current-user',
      content,
      timestamp: new Date().toISOString()
    };
    setComments(prev => [...prev, newComment]);
  };

  const handleInviteCollaborators = () => {
    // Mock invite functionality
    console.log('Opening invite dialog...');
  };

  const handleExport = () => {
    // Mock export functionality
    console.log('Exporting canvas...');
  };

  const handleUpload = () => {
    // Mock upload functionality
    console.log('Opening file upload...');
  };

  const handleClear = () => {
    console.log('Canvas cleared');
  };

  return (
    <AppShell
      user={user}
      onInviteCollaborators={handleInviteCollaborators}
      onExport={handleExport}
    >
      <CanvasToolbar
        tool={tool}
        onToolChange={setTool}
        color={color}
        onColorChange={setColor}
        strokeWidth={strokeWidth}
        onStrokeWidthChange={setStrokeWidth}
        onClear={handleClear}
        onUpload={handleUpload}
      />
      
      <Canvas
        tool={tool}
        color={color}
        strokeWidth={strokeWidth}
        onToolChange={setTool}
        onColorChange={setColor}
        onStrokeWidthChange={setStrokeWidth}
        onClear={handleClear}
      />
      
      <Sidebar
        comments={comments}
        onAddComment={handleAddComment}
        activeUsers={activeUsers}
      />
    </AppShell>
  );
}

export default App;