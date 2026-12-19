import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  as?: 'div' | 'article';
  /** Enables subtle 3D perspective micro-tilt on desktop hover */
  tilt?: boolean;
  tiltMaxDeg?: number;
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.16)',
  as = 'div',
  tilt = false,
  tiltMaxDeg = 3.5,
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);

      if (tilt && window.matchMedia('(pointer: fine)').matches) {
        const px = (x / rect.width - 0.5) * 2; // -1..1
        const py = (y / rect.height - 0.5) * 2; // -1..1
        const rotX = (-py * tiltMaxDeg).toFixed(2);
        const rotY = (px * tiltMaxDeg).toFixed(2);
        el.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tilt && ref.current) {
      ref.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
    onMouseLeave?.(e);
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--spotlight-color': spotlightColor, ...style } as React.CSSProperties}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

export default SpotlightCard;
