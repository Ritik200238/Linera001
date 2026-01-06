import { useEffect, useRef, useState } from 'react';
import { FPS } from '../lib/constants';

export const useGameLoop = (callback: (deltaTime: number) => void) => {
  const [isRunning, setIsRunning] = useState(true);
  const callbackRef = useRef(callback);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isRunning) return;

    let animationFrameId: number;

    const loop = (currentTime: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = currentTime;
      }

      const deltaTime = currentTime - lastTimeRef.current;
      lastTimeRef.current = currentTime;

      callbackRef.current(deltaTime);

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isRunning]);

  return { isRunning, setIsRunning };
};
