import { useEffect, useState } from "react";
import Confetti from "react-confetti";

function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

interface ConfettiCelebrationProps {
  show: boolean;
  onComplete?: () => void;
  duration?: number;
}

export function ConfettiCelebration({ 
  show, 
  onComplete,
  duration = 3000 
}: ConfettiCelebrationProps) {
  const { width, height } = useWindowSize();
  const [isActive, setIsActive] = useState(show);

  useEffect(() => {
    if (show) {
      setIsActive(true);
      const timer = setTimeout(() => {
        setIsActive(false);
        onComplete?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onComplete]);

  if (!isActive) return null;

  return (
    <Confetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={500}
      gravity={0.3}
      colors={['#8b5cf6', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b']}
    />
  );
}
