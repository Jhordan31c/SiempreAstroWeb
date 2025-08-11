import React from 'react';
import { motion } from 'framer-motion';

interface CircleProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;        // diameter in px
  animate?: boolean;    // whether to spin + highlight
  children?: React.ReactNode;
}

export const Circle: React.FC<CircleProps> = ({
  size = 240,
  animate = false,
  children,
  className = '',
  style = {},
  ...props
}) => {
  return (
    <div
      // make this relative so the absolute ring fills it
      className={`bg-zinc-900 rounded-full flex items-center justify-center ${className}`}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      <motion.div
        // only rotate when `animate` is true
        animate={animate ? { rotate: 360 } : undefined}
        // only apply infinite transition when animating
        transition={animate ? { duration: 15, ease: 'linear', repeat: Infinity } : undefined}
        // base ring + only add cyan‐top when animating
        className={`
          absolute inset-0
          rounded-full
          outline outline-[5px] -outline-offset-[5px] outline-cyan-600/20
          border-[6px] border-transparent
          ${animate ? 'border-t-cyan-500/40' : ''}
        `}
      />
      {children}
    </div>
  );
};
