import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  as?: 'div' | 'article';
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.14)',
  as = 'div',
  style,
  onMouseMove,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ '--spotlight-color': spotlightColor, ...style } as React.CSSProperties}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

export default SpotlightCard;
