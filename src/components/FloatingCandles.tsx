import React from 'react';

interface FloatingCandleProps {
  candlesCount?: number;
}

export const FloatingCandles: React.FC<FloatingCandleProps> = ({ candlesCount = 14 }) => {
  // Pre-configured candle positions and float animation timings
  const candleConfigs = [
    { left: '6%', top: '22px', height: '48px', delay: '0s', anim: 'animate-float-candle-1', scale: 0.9 },
    { left: '13%', top: '55px', height: '36px', delay: '1.2s', anim: 'animate-float-candle-2', scale: 0.75 },
    { left: '21%', top: '15px', height: '56px', delay: '0.5s', anim: 'animate-float-candle-3', scale: 1 },
    { left: '29%', top: '48px', height: '40px', delay: '2.1s', anim: 'animate-float-candle-1', scale: 0.85 },
    { left: '37%', top: '25px', height: '52px', delay: '0.8s', anim: 'animate-float-candle-2', scale: 0.95 },
    { left: '46%', top: '60px', height: '38px', delay: '1.7s', anim: 'animate-float-candle-3', scale: 0.8 },
    { left: '54%', top: '18px', height: '62px', delay: '0.3s', anim: 'animate-float-candle-1', scale: 1.05 },
    { left: '63%', top: '52px', height: '42px', delay: '2.5s', anim: 'animate-float-candle-2', scale: 0.85 },
    { left: '71%', top: '28px', height: '50px', delay: '1.0s', anim: 'animate-float-candle-3', scale: 0.9 },
    { left: '79%', top: '58px', height: '36px', delay: '1.9s', anim: 'animate-float-candle-1', scale: 0.75 },
    { left: '87%', top: '20px', height: '58px', delay: '0.6s', anim: 'animate-float-candle-2', scale: 1 },
    { left: '94%', top: '45px', height: '44px', delay: '2.3s', anim: 'animate-float-candle-3', scale: 0.85 },
  ].slice(0, candlesCount);

  return (
    <div className="absolute top-0 left-0 right-0 h-44 overflow-hidden pointer-events-none z-10 select-none">
      {/* Upper atmospheric warm sunlight shimmer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fbf8f0]/60 via-[#f8f2e2]/20 to-transparent" />

      {candleConfigs.map((candle, idx) => (
        <div
          key={idx}
          className={`absolute flex flex-col items-center ${candle.anim}`}
          style={{
            left: candle.left,
            top: candle.top,
            animationDelay: candle.delay,
            transform: `scale(${candle.scale})`,
            filter: 'drop-shadow(0 4px 10px rgba(184, 134, 11, 0.25))',
          }}
        >
          {/* Flame Halo Aura Glow */}
          <div className="absolute -top-3 w-10 h-10 rounded-full bg-gradient-to-b from-[#ffd700]/30 via-[#f59e0b]/15 to-transparent blur-md pointer-events-none animate-pulse" />

          {/* Candle Flame SVG */}
          <div className="relative z-10 animate-candle-flame">
            <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer golden flame */}
              <path
                d="M6 0 C8.5 4.5, 11 8, 11 12 C11 15.3, 8.8 18, 6 18 C3.2 18, 1 15.3, 1 12 C1 8, 3.5 4.5, 6 0 Z"
                fill="url(#candleFlameOuter)"
              />
              {/* Inner bright warm core */}
              <path
                d="M6 5 C7.2 8, 8.5 10.5, 8.5 13 C8.5 15, 7.4 16.8, 6 16.8 C4.6 16.8, 3.5 15, 3.5 13 C3.5 10.5, 4.8 8, 6 5 Z"
                fill="url(#candleFlameInner)"
              />
              {/* Wick */}
              <line x1="6" y1="14" x2="6" y2="18" stroke="#5c3a1a" strokeWidth="1" />
              <defs>
                <linearGradient id="candleFlameOuter" x1="6" y1="0" x2="6" y2="18" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#fffdf0" />
                  <stop offset="35%" stopColor="#fde047" />
                  <stop offset="70%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="candleFlameInner" x1="6" y1="5" x2="6" y2="16.8" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="70%" stopColor="#fffbeb" />
                  <stop offset="100%" stopColor="#fde047" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Warm Ivory/Beeswax Candle Body */}
          <div
            className="w-3 rounded-b-sm bg-gradient-to-r from-[#f5eee0] via-[#ffffff] to-[#ede3d1] shadow-sm relative overflow-hidden border-t border-[#f0e6d2]"
            style={{ height: candle.height }}
          >
            {/* Wax dripping detail */}
            <div className="absolute top-0 left-0.5 w-1 h-3 rounded-b-full bg-[#ffffff] opacity-90" />
            <div className="absolute top-0 right-0.5 w-0.8 h-2 rounded-b-full bg-[#fbf6ec] opacity-85" />
            {/* Soft bottom shading */}
            <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-[#cbbfa6]/25 to-transparent" />
          </div>
        </div>
      ))}
    </div>
  );
};
