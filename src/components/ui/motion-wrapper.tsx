'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Reusable wrapper for staggered reveal animations.
export function MotionReveal({
  children,
  className,
  delay = 0,
  staggerChildren = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  staggerChildren?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            delay: delay,
            staggerChildren: staggerChildren,
            when: 'beforeChildren',
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Reusable wrapper for individual item reveals.
export function MotionItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
