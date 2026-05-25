import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'mono';
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '', size = 120 }) => {
  // Brand Colors
  const lightBg = '#F7F4EE';
  const darkBlue = '#44515E';
  const gold = '#D6B36A';
  const darkBg = '#2E3740';

  const isLight = variant === 'light';

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full transition-all duration-300"
      >
        {/* Outer subtle shadow / glow if dark */}
        {!isLight && (
          <circle cx="150" cy="150" r="135" fill="#44515E" className="opacity-10" />
        )}

        {/* Thin Gold Circle Ring of the logo */}
        <circle
          cx="150"
          cy="150"
          r="105"
          stroke={gold}
          strokeWidth="1.5"
          strokeDasharray="400 30"
          className="transform -rotate-45 origin-center"
        />

        {/* Cursive / Calligraphic Script sweep path resembling dynamic aesthetic arrow direction */}
        <path
          d="M 50 200 C 95 210, 105 170, 160 145 C 205 125, 230 115, 270 95"
          stroke={isLight ? darkBlue : '#FFFFFF'}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Arrow head pointing top right */}
        <path
          d="M 260 95 L 271 94.5 L 268 105"
          stroke={isLight ? darkBlue : '#FFFFFF'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Cursive styled text for "fontenelle" */}
        {/* We use a combination of elegant svg texts with Georgia/serif italicized feel or fallback for maximum beauty */}
        <text
          x="190"
          y="180"
          fill={isLight ? darkBlue : '#FFFFFF'}
          fontFamily="Georgia, 'Playfair Display', serif"
          fontSize="36"
          fontStyle="italic"
          fontWeight="400"
          textAnchor="middle"
          letterSpacing="0.5"
          className="select-none select-none italic"
        >
          fontenelle
        </text>

        {/* Modern clean spaced sans-serif for "ACADEMY" */}
        <text
          x="190"
          y="202"
          fill={isLight ? '#5F6F7F' : gold}
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="15"
          fontWeight="500"
          letterSpacing="6"
          textAnchor="middle"
          className="select-none tracking-[6px]"
        >
          ACADEMY
        </text>
      </svg>
    </div>
  );
};
