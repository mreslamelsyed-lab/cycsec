'use client';

import { useEffect, useRef, useState } from 'react';

type TypingAnimationProps = {
  text: string;
  speed?: number; // milliseconds per character
  className?: string;
};

export function TypingAnimation({ text, speed = 40, className }: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState('');
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    // Respect reduced motion: show the full sentence immediately.
    if (prefersReducedMotion) {
      setDisplayedText(text);
      return;
    }

    // Reset the animation when the text or speed changes.
    setDisplayedText('');
    indexRef.current = 0;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    const tick = () => {
      if (indexRef.current >= text.length) return;
      setDisplayedText(text.substring(0, indexRef.current + 1));
      indexRef.current++;
      timerRef.current = setTimeout(tick, speed);
    };

    timerRef.current = setTimeout(tick, speed);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [text, speed, prefersReducedMotion]);

  return (
    <span
      className={className}
      style={{
        position: 'relative',
        display: 'block',
        maxWidth: '100%',
        textAlign: 'center',
      }}
    >
      {/* Invisible full-text block: reserves layout space for the complete
          sentence (including all wrapped lines) so the container never
          shifts as characters are typed. */}
      <span
        aria-hidden="true"
        style={{
          display: 'block',
          whiteSpace: 'normal',
          textAlign: 'center',
          opacity: 0,
          pointerEvents: 'none',
        }}
      >
        {text}
      </span>

      {/* Visible typed text, overlaid exactly on top of the reserved space.
          It wraps naturally (white-space: normal) and the cursor appears
          inline with the last typed character. */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          whiteSpace: 'normal',
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        {displayedText}
        {displayedText.length < text.length && <span className="typing-cursor" />}
      </span>
    </span>
  );
}
