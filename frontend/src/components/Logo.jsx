import React from 'react';

export const Logo = ({
  size = 'md',
  showText = true,
  subtitle = 'Business Intelligence Platform',
  variant = 'dark', // 'dark' for white/light headers, 'light' for dark/navy headers
}) => {
  const sizeMap = {
    sm: {
      box: 'w-7 h-7',
      svg: 20,
      text: 'text-base',
      sub: 'text-[9px]',
    },
    md: {
      box: 'w-9 h-9',
      svg: 24,
      text: 'text-lg sm:text-xl',
      sub: 'text-[10px]',
    },
    lg: {
      box: 'w-12 h-12',
      svg: 30,
      text: 'text-2xl',
      sub: 'text-xs',
    },
    xl: {
      box: 'w-14 h-14',
      svg: 36,
      text: 'text-3xl',
      sub: 'text-xs',
    },
  };

  const currentSize = sizeMap[size] || sizeMap.md;
  const isLight = variant === 'light';

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Geometric Venture AI Cube Icon (Executive Navy + Gold/Teal) */}
      <div
        className={`${currentSize.box} rounded-2xl bg-gradient-to-tr from-[#0B2545] via-[#1D4ED8] to-[#00F2DE] p-0.5 shadow-lg shadow-blue-900/20 flex items-center justify-center shrink-0 group relative`}
      >
        <div className="w-full h-full rounded-[14px] bg-[#0B2545] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFDE59]/20 to-transparent" />

          <svg
            width={currentSize.svg}
            height={currentSize.svg}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-10 transition-transform duration-300 group-hover:scale-110"
          >
            {/* Top Facet */}
            <path
              d="M16 3L27 9.5L16 16L5 9.5L16 3Z"
              fill="url(#ventureTopGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Left Facet */}
            <path
              d="M5 11V22.5L16 29V17.5L5 11Z"
              fill="url(#ventureLeftGrad)"
              stroke="#00F2DE"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Right Facet */}
            <path
              d="M27 11V22.5L16 29V17.5L27 11Z"
              fill="url(#ventureRightGrad)"
              stroke="#FFDE59"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Center Core Node */}
            <circle cx="16" cy="16" r="3.5" fill="#FFFFFF" />
            <circle cx="16" cy="16" r="2" fill="#FFDE59" />

            <defs>
              <linearGradient id="ventureTopGrad" x1="5" y1="3" x2="27" y2="16" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="1" stopColor="#FFDE59" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="ventureLeftGrad" x1="5" y1="11" x2="16" y2="29" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1D4ED8" />
                <stop offset="1" stopColor="#0B2545" />
              </linearGradient>
              <linearGradient id="ventureRightGrad" x1="16" y1="17.5" x2="27" y2="29" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00F2DE" />
                <stop offset="1" stopColor="#0D4C92" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-black tracking-wider ${
                isLight ? 'text-white' : 'text-[#0B2545]'
              } ${currentSize.text}`}
            >
              VENTURE
            </span>
            <span
              className={`font-black tracking-wider text-transparent bg-clip-text ${
                isLight
                  ? 'bg-gradient-to-r from-[#FFDE59] via-amber-300 to-[#00F2DE]'
                  : 'bg-gradient-to-r from-[#0D4C92] via-[#1D4ED8] to-[#0891B2]'
              } ${currentSize.text}`}
            >
              AI
            </span>
          </div>
          {subtitle && (
            <span
              className={`font-semibold tracking-wide mt-0.5 ${
                isLight ? 'text-white/75' : 'text-slate-500'
              } ${currentSize.sub}`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Logo;
