'use client'

import { FC } from 'react';

interface SimpleGlitchTextProps {
  children: string;
  className?: string;
}

const SimpleGlitchText: FC<SimpleGlitchTextProps> = ({
  children,
  className = ''
}) => {
  return (
    <div className={`relative inline-block ${className}`}>
      <span 
        className="glitch-text text-5xl md:text-6xl font-bold text-white relative inline-block"
        data-text={children}
        style={{
          '--after-duration': '4s',
          '--before-duration': '3s'
        } as React.CSSProperties}
      >
        {children}
      </span>
      <style jsx>{`
        .glitch-text {
          position: relative;
        }
        
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: transparent;
        }
        
        .glitch-text::before {
          left: -2px;
          text-shadow: 2px 0 #ff0040;
          animation: glitch-before 3s infinite linear alternate-reverse;
        }
        
        .glitch-text::after {
          left: 2px;
          text-shadow: -2px 0 #00ffff;
          animation: glitch-after 4s infinite linear alternate-reverse;
        }
        
        @keyframes glitch-before {
          0% { clip-path: inset(20% 0 50% 0); }
          5% { clip-path: inset(10% 0 60% 0); }
          10% { clip-path: inset(15% 0 55% 0); }
          15% { clip-path: inset(25% 0 35% 0); }
          20% { clip-path: inset(30% 0 40% 0); }
          25% { clip-path: inset(40% 0 20% 0); }
          30% { clip-path: inset(10% 0 60% 0); }
          35% { clip-path: inset(15% 0 55% 0); }
          40% { clip-path: inset(25% 0 35% 0); }
          45% { clip-path: inset(30% 0 40% 0); }
          50% { clip-path: inset(20% 0 50% 0); }
          55% { clip-path: inset(10% 0 60% 0); }
          60% { clip-path: inset(15% 0 55% 0); }
          65% { clip-path: inset(25% 0 35% 0); }
          70% { clip-path: inset(30% 0 40% 0); }
          75% { clip-path: inset(40% 0 20% 0); }
          80% { clip-path: inset(20% 0 50% 0); }
          85% { clip-path: inset(10% 0 60% 0); }
          90% { clip-path: inset(15% 0 55% 0); }
          95% { clip-path: inset(25% 0 35% 0); }
          100% { clip-path: inset(30% 0 40% 0); }
        }
        
        @keyframes glitch-after {
          0% { clip-path: inset(25% 0 45% 0); }
          5% { clip-path: inset(15% 0 65% 0); }
          10% { clip-path: inset(20% 0 50% 0); }
          15% { clip-path: inset(30% 0 30% 0); }
          20% { clip-path: inset(35% 0 35% 0); }
          25% { clip-path: inset(45% 0 15% 0); }
          30% { clip-path: inset(15% 0 65% 0); }
          35% { clip-path: inset(20% 0 50% 0); }
          40% { clip-path: inset(30% 0 30% 0); }
          45% { clip-path: inset(35% 0 35% 0); }
          50% { clip-path: inset(25% 0 45% 0); }
          55% { clip-path: inset(15% 0 65% 0); }
          60% { clip-path: inset(20% 0 50% 0); }
          65% { clip-path: inset(30% 0 30% 0); }
          70% { clip-path: inset(35% 0 35% 0); }
          75% { clip-path: inset(45% 0 15% 0); }
          80% { clip-path: inset(25% 0 45% 0); }
          85% { clip-path: inset(15% 0 65% 0); }
          90% { clip-path: inset(20% 0 50% 0); }
          95% { clip-path: inset(30% 0 30% 0); }
          100% { clip-path: inset(35% 0 35% 0); }
        }
      `}</style>
    </div>
  );
};

export default SimpleGlitchText;