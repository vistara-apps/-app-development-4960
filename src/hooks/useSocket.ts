import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { DrawingEvent } from '../types';

export const useSocket = (roomId: string) => {
  const [isConnected, setIsConnected] = useState(false);
  const [activeUsers, setActiveUsers] = useState<string[]>([]);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Mock socket connection for demonstration
    const mockSocket = {
      emit: (event: string, data: any) => {
        console.log('Socket emit:', event, data);
      },
      on: (event: string, callback: Function) => {
        console.log('Socket listening to:', event);
      },
      off: (event: string, callback?: Function) => {
        console.log('Socket off:', event);
      },
      disconnect: () => {
        console.log('Socket disconnected');
        setIsConnected(false);
      }
    } as any;

    socketRef.current = mockSocket;
    setIsConnected(true);
    setActiveUsers(['user1', 'user2']);

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [roomId]);

  const emitDrawingEvent = (event: DrawingEvent) => {
    if (socketRef.current) {
      socketRef.current.emit('drawing-event', event);
    }
  };

  const joinRoom = (userId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('join-room', { roomId, userId });
    }
  };

  return {
    socket: socketRef.current,
    isConnected,
    activeUsers,
    emitDrawingEvent,
    joinRoom
  };
};