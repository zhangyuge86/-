import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Photo } from '../types';

interface PhotoCardProps {
  photo: Photo;
  index: number;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({ photo, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="absolute perspective-1000"
      style={{
        left: `calc(50% + ${photo.x || 0}px)`,
        top: `calc(40% + ${photo.y || 0}px)`,
        marginLeft: '-6rem', // center offset
        zIndex: isFlipped ? 50 : 1 + index,
      }}
    >
      <motion.div
        drag
        dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
        whileHover={{ scale: 1.05, zIndex: 60 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 50, rotate: 0 }}
        animate={{ 
          opacity: 1, 
          y: 0, 
          rotate: isFlipped ? 0 : photo.rotation,
          transition: { delay: index * 0.1 } 
        }}
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-48 sm:w-56 cursor-pointer transform-gpu preserve-3d transition-transform duration-500"
        style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : `rotateZ(${photo.rotation}deg)`
        }}
      >
        {/* Front Side */}
        <div 
            className="absolute inset-0 bg-white p-3 pb-8 shadow-xl rounded-sm backface-hidden"
            style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="aspect-[3/4] overflow-hidden bg-gray-100 rounded-sm mb-2 relative group">
            <img 
              src={photo.url} 
              alt={photo.caption} 
              className="w-full h-full object-cover pointer-events-none"
              draggable="false"
            />
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-10 transition-opacity" />
            
            {/* Click hint */}
            <div className="absolute bottom-2 right-2 bg-white/80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22v-9"/></svg>
            </div>
          </div>
          <p className="text-center font-hand text-gray-600 text-lg rotate-1">{photo.caption}</p>
          {/* Decorative Tape Front */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 bg-yellow-200/80 rotate-2 shadow-sm" />
        </div>

        {/* Back Side */}
        <div 
            className="absolute inset-0 bg-[#fffdf0] p-6 shadow-xl rounded-sm backface-hidden flex flex-col items-center justify-center text-center border-2 border-gray-100"
            style={{ 
                backfaceVisibility: 'hidden', 
                transform: 'rotateY(180deg)',
                height: '100%' // Ensure height matches for absolute positioning
            }}
        >
             {/* Decorative Tape Back */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 bg-pink-200/80 -rotate-2 shadow-sm" />
            
            <div className="font-hand text-xl text-slate-700 leading-relaxed">
                {photo.message || "Best wishes!"}
            </div>
            <div className="mt-4 text-pink-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="mx-auto"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </div>
            <p className="text-xs text-gray-400 mt-auto w-full text-right">- To Xianxian</p>
        </div>

        {/* Height spacer for the parent relative container to have size (since children are absolute) 
            Actually, the parent is absolute, so we hardcode size in className.
            The internal divs need explicit dimensions or aspect ratio logic.
            Using aspect ratio utility in Tailwind or explicit height in style.
        */}
        <div className="invisible aspect-[3/4] w-full" style={{ height: '320px' }}></div>
      </motion.div>
    </div>
  );
};