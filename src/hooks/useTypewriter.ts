import { useState, useEffect } from 'react';

export interface TypewriterResult {
  displayed: string;
  done: boolean;
}

export function useTypewriter(text: string, speed: number = 38, startDelay: number = 600): TypewriterResult {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);

    let currentIndex = 0;
    let intervalId: NodeJS.Timeout | null = null;

    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        if (currentIndex < text.length) {
          currentIndex++;
          setDisplayed(text.slice(0, currentIndex));
          if (currentIndex === text.length) {
            setDone(true);
            if (intervalId) clearInterval(intervalId);
          }
        } else {
          setDone(true);
          if (intervalId) clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}
