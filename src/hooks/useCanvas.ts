import { useRef, useEffect, useState } from 'react';
import { CanvasObject, DrawingEvent } from '../types';

export const useCanvas = (onDrawingEvent?: (event: DrawingEvent) => void) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pen' | 'rect' | 'circle' | 'text'>('pen');
  const [color, setColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [objects, setObjects] = useState<CanvasObject[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.lineCap = 'round';
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = strokeWidth;
    contextRef.current = context;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }, [color, strokeWidth]);

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !contextRef.current) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setIsDrawing(true);
    contextRef.current.beginPath();
    contextRef.current.moveTo(x, y);
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !contextRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (tool === 'pen') {
      contextRef.current.lineTo(x, y);
      contextRef.current.stroke();
    }
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    contextRef.current?.closePath();
  };

  const addShape = (type: 'rect' | 'circle', x: number, y: number) => {
    const newObject: CanvasObject = {
      id: Date.now().toString(),
      type,
      x,
      y,
      width: 100,
      height: 100,
      fill: color,
      stroke: color
    };

    setObjects(prev => [...prev, newObject]);
    drawObject(newObject);

    if (onDrawingEvent) {
      onDrawingEvent({
        type: 'object-added',
        object: newObject,
        userId: 'current-user'
      });
    }
  };

  const drawObject = (obj: CanvasObject) => {
    const context = contextRef.current;
    if (!context) return;

    context.fillStyle = obj.fill || color;
    context.strokeStyle = obj.stroke || color;

    switch (obj.type) {
      case 'rect':
        if (obj.width && obj.height) {
          context.fillRect(obj.x, obj.y, obj.width, obj.height);
        }
        break;
      case 'circle':
        if (obj.width) {
          context.beginPath();
          context.arc(obj.x, obj.y, obj.width / 2, 0, 2 * Math.PI);
          context.fill();
        }
        break;
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    setObjects([]);
  };

  return {
    canvasRef,
    tool,
    setTool,
    color,
    setColor,
    strokeWidth,
    setStrokeWidth,
    objects,
    startDrawing,
    draw,
    stopDrawing,
    addShape,
    clearCanvas
  };
};