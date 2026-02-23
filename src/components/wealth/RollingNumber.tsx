import React, { useEffect, useState, useRef } from 'react';

interface RollingNumberProps {
  value: number;
  duration?: number;
  format?: (val: number) => string;
  className?: string;
}

const RollingNumber: React.FC<RollingNumberProps> = ({ 
  value, 
  duration = 500, 
  format,
  className 
}) => {
  const [displayValue, setDisplayValue] = useState(value);
  const startValueRef = useRef(value);
  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    startValueRef.current = displayValue;
    startTimeRef.current = null;
    
    const animate = (time: number) => {
      if (startTimeRef.current === null) startTimeRef.current = time;
      const progress = Math.min((time - startTimeRef.current) / duration, 1);
      
      // Easing: easeOutExpo for "rolling" feel
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const nextValue = startValueRef.current + (value - startValueRef.current) * ease;
      setDisplayValue(nextValue);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration]);

  const formatted = format ? format(displayValue) : Math.round(displayValue).toLocaleString();

  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
};

export default RollingNumber;
