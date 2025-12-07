import React from 'react';

interface RabbitProps {
  expression?: 'happy' | 'crazy' | 'angry' | 'shocked';
  className?: string;
  color?: string;
}

export const RabbitIcon: React.FC<RabbitProps> = ({ expression = 'happy', className = '', color = '#ffffff' }) => {
  return (
    <svg viewBox="0 0 120 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* --- Body Shape --- */}
      <path d="M30 60 C 20 130, 100 130, 90 60 C 85 40, 35 40, 30 60" fill={color} stroke="black" strokeWidth="3" />
      
      {/* Belly Patch */}
      <ellipse cx="60" cy="95" rx="20" ry="25" fill="white" opacity="0.4" />

      {/* --- Ears (Dynamic based on expression) --- */}
      {/* Left Ear */}
      <path d={expression === 'shocked' ? "M35 45 C 30 5, 20 5, 25 35" : "M35 45 C 25 10, 15 5, 25 35"} fill={color} stroke="black" strokeWidth="3" />
      <path d={expression === 'shocked' ? "M32 40 C 30 15, 25 15, 28 35" : "M32 40 C 25 15, 20 15, 28 35"} fill="pink" opacity="0.6" />
      
      {/* Right Ear */}
      <path d={expression === 'angry' ? "M85 45 C 95 20, 105 25, 95 35" : "M85 45 C 95 10, 105 5, 95 35"} fill={color} stroke="black" strokeWidth="3" />
      <path d={expression === 'angry' ? "M88 40 C 92 25, 98 25, 92 35" : "M88 40 C 95 15, 100 15, 92 35"} fill="pink" opacity="0.6" />

      {/* --- Arms --- */}
      {expression === 'crazy' || expression === 'shocked' ? (
        <>
            <path d="M25 80 C 5 60, 5 40, 20 55" fill={color} stroke="black" strokeWidth="3" strokeLinecap="round" />
            <path d="M95 80 C 115 60, 115 40, 100 55" fill={color} stroke="black" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
            <path d="M28 85 C 15 95, 25 105, 35 100" fill={color} stroke="black" strokeWidth="3" strokeLinecap="round" />
            <path d="M92 85 C 105 95, 95 105, 85 100" fill={color} stroke="black" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* --- Face --- */}
      
      {/* Eyes Container */}
      <g transform={expression === 'crazy' ? "rotate(5, 60, 60)" : ""}>
          {/* Left Eye */}
          <circle cx="45" cy="55" r={expression === 'shocked' ? 12 : 14} fill="white" stroke="black" strokeWidth="2" />
          {/* Right Eye */}
          <circle cx="75" cy="55" r={expression === 'crazy' ? 10 : 14} fill="white" stroke="black" strokeWidth="2" />
          
          {/* Brows for Angry */}
          {expression === 'angry' && (
              <>
                 <path d="M30 40 L 55 50" stroke="black" strokeWidth="3" />
                 <path d="M90 40 L 65 50" stroke="black" strokeWidth="3" />
              </>
          )}

          {/* Pupils */}
          {expression === 'crazy' ? (
            <>
               <circle cx="45" cy="55" r="2" fill="black" />
               <circle cx="75" cy="55" r="4" fill="black" />
               <path d="M35 55 L 42 58" stroke="red" strokeWidth="0.5" opacity="0.7"/>
               <path d="M85 55 L 78 52" stroke="red" strokeWidth="0.5" opacity="0.7"/>
            </>
          ) : expression === 'shocked' ? (
            <>
               <circle cx="45" cy="55" r="2" fill="black" />
               <circle cx="75" cy="55" r="2" fill="black" />
            </>
          ) : (
            <>
               <circle cx="45" cy="55" r="4" fill="black" />
               <circle cx="75" cy="55" r="4" fill="black" />
            </>
          )}
      </g>

      {/* Mouth */}
      {expression === 'crazy' ? (
        <>
            <path d="M40 75 Q 60 100 80 75 Z" fill="#4a0404" stroke="black" strokeWidth="2" />
            <path d="M50 88 Q 60 95 70 88" fill="red" />
            <rect x="48" y="75" width="8" height="12" fill="white" stroke="black" strokeWidth="1" rx="1" />
            <rect x="64" y="75" width="8" height="10" fill="white" stroke="black" strokeWidth="1" rx="1" />
        </>
      ) : expression === 'shocked' ? (
        <ellipse cx="60" cy="85" rx="10" ry="15" fill="black" />
      ) : expression === 'angry' ? (
        <path d="M45 85 Q 60 75 75 85" fill="none" stroke="black" strokeWidth="2" />
      ) : (
        <>
             <path d="M50 75 Q 60 80 70 75" fill="none" stroke="black" strokeWidth="2" />
             <rect x="56" y="75" width="8" height="8" fill="white" stroke="black" strokeWidth="1" rx="1" />
        </>
      )}

    </svg>
  );
};