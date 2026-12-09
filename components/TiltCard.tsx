import React, { useRef, useState } from 'react';

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  maxTiltDeg?: number;
  children: React.ReactNode;
}

export function TiltCard({ maxTiltDeg = 8, className = '', children, ...props }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * maxTiltDeg * 2).toFixed(2);
    const ry = (x * maxTiltDeg * 2).toFixed(2);
    setTransform(`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTransform('perspective(900px) rotateX(0deg) rotateY(0deg)')}
      style={{ transform, transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`rounded-2xl border border-white/10 bg-zinc-900/70 p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
