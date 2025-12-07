import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RabbitIcon } from './components/RabbitIcon';
import { PhotoCard } from './components/PhotoCard';
import { Photo, RabbitState, StickerData, RoomType } from './types';
import { Music, PartyPopper, Camera, Crown, Gift } from 'lucide-react';

// --- DATA ---
const PHOTO_DATA: Photo[] = [
  { 
    id: 1, 
    url: 'https://images.unsplash.com/photo-1516575150278-77136aed6920?q=80&w=600&auto=format&fit=crop', 
    caption: 'Winter Angel ❄️', 
    message: 'Even in the coldest winter, your smile warms the world.',
    rotation: -12, 
    x: -80, // Dispersed to Top-Left
    y: -140 
  },
  { 
    id: 2, 
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80', 
    caption: 'Princess Vibes ✨', 
    message: 'Your elegance shines brighter than any diamond, Xianxian!',
    rotation: 8, 
    x: 90, // Dispersed to Top-Right
    y: -60 
  },
  { 
    id: 3, 
    url: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80', 
    caption: 'Sweet Moments 🍰', 
    message: 'Life is sweet, but not as sweet as you.',
    rotation: -6, 
    x: -75, // Dispersed to Bottom-Left
    y: 90 
  },
  { 
    id: 4, 
    url: 'https://images.unsplash.com/photo-1524638431109-93d95c968f03?w=600&q=80', 
    caption: 'Forever 18 👑', 
    message: 'A true princess never ages past 18!',
    rotation: 15, 
    x: 85, // Dispersed to Bottom-Right
    y: 160 
  }
];

const STICKER_DATA: StickerData[] = [
    { id: 1, type: 'bunny', x: -110, y: 190, rotation: -10, scale: 1 },
    { id: 2, type: 'heart', x: 100, y: -190, rotation: 15, scale: 0.8 },
    { id: 3, type: 'crown', x: 0, y: -230, rotation: 0, scale: 1.5 },
    { id: 4, type: 'star', x: -130, y: 0, rotation: 45, scale: 0.6 },
];

const ROYAL_MESSAGES = [
  "公主殿下万福金安！💖",
  "今天你最闪耀！✨",
  "愿所有美好如期而至 🌸",
  "记得要开心哦！😊",
  "新的一岁，更爱自己 👑"
];

const RABBIT_COLORS = ['#ffffff', '#fff0f5', '#e0f2fe', '#fef3c7', '#f3e8ff'];
const RABBIT_EXPRESSIONS = ['crazy', 'happy', 'shocked', 'crazy', 'angry'] as const;

// --- Sub-Components ---

const Sticker = ({ data }: { data: StickerData }) => (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ scale: 0 }}
      animate={{ scale: data.scale, rotate: data.rotation }}
      className="absolute z-30 cursor-grab active:cursor-grabbing"
      style={{ left: `calc(50% + ${data.x}px)`, top: `calc(50% + ${data.y}px)` }}
    >
      {data.type === 'bunny' && (
          <div className="relative group">
              <RabbitIcon expression="happy" className="w-24 h-24 drop-shadow-lg text-pink-200" color="#fff0f5" />
          </div>
      )}
      {data.type === 'crown' && <div className="text-6xl drop-shadow-md filter brightness-110">👑</div>}
      {data.type === 'heart' && <div className="text-5xl text-red-400 drop-shadow-md">❤️</div>}
      {data.type === 'star' && <div className="text-5xl text-yellow-400 drop-shadow-md animate-pulse">✨</div>}
    </motion.div>
);

const RoyalGiftBox = () => (
    <div className="relative w-48 h-48">
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="boxGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#F472B6" /> 
                    <stop offset="1" stopColor="#DB2777" /> 
                </linearGradient>
                <linearGradient id="lidGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FBCFE8" /> 
                    <stop offset="1" stopColor="#F9A8D4" /> 
                </linearGradient>
                <linearGradient id="ribbonGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FCD34D" />
                    <stop offset="1" stopColor="#F59E0B" />
                </linearGradient>
            </defs>

            {/* Box Body */}
            <path d="M40 80 L160 80 L150 170 L50 170 Z" fill="url(#boxGradient)" stroke="#9D174D" strokeWidth="2" />
            
            {/* Vertical Ribbon on Body */}
            <rect x="90" y="80" width="20" height="90" fill="url(#ribbonGradient)" />

            {/* Lid Group (Animated) */}
            <motion.g
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
                {/* Lid Base */}
                <path d="M30 60 L170 60 L170 85 L30 85 Z" fill="url(#lidGradient)" stroke="#9D174D" strokeWidth="2" />
                <path d="M30 60 L170 60 L180 50 L20 50 Z" fill="#FCE7F3" stroke="#9D174D" strokeWidth="2" opacity="0.5" />
                
                {/* Ribbon on Lid */}
                <rect x="90" y="50" width="20" height="35" fill="url(#ribbonGradient)" />
                <rect x="20" y="65" width="160" height="10" fill="url(#ribbonGradient)" fillOpacity="0.3" />

                {/* Bow */}
                <path d="M100 55 C 80 20, 40 40, 90 60 C 40 80, 80 100, 100 65 C 120 100, 160 80, 110 60 C 160 40, 120 20, 100 55" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
                <circle cx="100" cy="55" r="8" fill="#FDE68A" stroke="#B45309" />
            </motion.g>
        </svg>
        {/* Detail: Shinning effect */}
        <div className="absolute top-10 right-10 w-8 h-8 bg-white rounded-full blur-xl opacity-60 animate-ping" />
        {/* Glow */}
        <div className="absolute inset-0 bg-yellow-400/20 blur-2xl -z-10 rounded-full animate-pulse" />
    </div>
);

const IntroScene = () => (
    <motion.div 
      className="flex flex-col items-center justify-center h-full bg-gradient-to-b from-pink-100 to-purple-200"
      exit={{ opacity: 0, scale: 1.1 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center p-8 border-4 border-double border-pink-400 rounded-3xl bg-white/50 backdrop-blur-sm"
      >
        <Crown className="w-16 h-16 mx-auto text-yellow-500 mb-4 animate-bounce" />
        <h1 className="text-4xl md:text-6xl text-pink-600 mb-4 display-font">
          亲爱的公主殿下
        </h1>
        <h2 className="text-3xl md:text-5xl text-purple-600 font-hand">
          张贤贤
        </h2>
        <div className="mt-6 text-gray-500 font-hand">正在铺设红地毯...</div>
      </motion.div>
    </motion.div>
);

const CorrectionScene = ({ onComplete, fireConfetti }: { onComplete: () => void, fireConfetti: () => void }) => {
    const [step, setStep] = useState(0);

    useEffect(() => {
      const seq = async () => {
        await new Promise(r => setTimeout(r, 800));
        setStep(1); // Rabbit
        await new Promise(r => setTimeout(r, 1200));
        setStep(2); // Cross out
        await new Promise(r => setTimeout(r, 600));
        setStep(3); // Stamp 18
        fireConfetti();
        await new Promise(r => setTimeout(r, 2500));
        onComplete();
      };
      seq();
    }, [onComplete, fireConfetti]);

    return (
      <div className="flex flex-col items-center justify-center h-full relative w-full overflow-hidden bg-gradient-to-br from-pink-100 to-purple-200">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
        
        <h1 className="text-4xl md:text-7xl text-pink-500 mb-4 display-font relative text-center z-10 flex flex-col items-center gap-4">
          <div>祝公主殿下</div>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <span className="relative inline-block mx-2">
                <span className={`transition-opacity duration-300 ${step >= 2 ? 'opacity-30 text-gray-400' : 'text-pink-600'} text-6xl`}>
                    21岁
                </span>
                {step >= 2 && (
                <motion.div 
                    initial={{ pathLength: 0, opacity: 0 }} 
                    animate={{ pathLength: 1, opacity: 1 }}
                    className="absolute inset-0 pointer-events-none"
                >
                    <svg className="w-full h-full absolute top-0 left-0 overflow-visible" viewBox="0 0 100 60">
                      <motion.path d="M-10 10 L110 50" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
                      <motion.path d="M-10 50 L110 10" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
                    </svg>
                </motion.div>
                )}
            </span>
            <span className="text-4xl">生日快乐!</span>
          </div>
        </h1>

        {step >= 3 && (
          <motion.div 
            initial={{ scale: 5, opacity: 0, rotate: -15 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            type="spring"
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-16 z-50"
          >
             <div className="relative">
                <Crown className="absolute -top-12 left-1/2 -translate-x-1/2 w-20 h-20 text-yellow-400 drop-shadow-lg animate-bounce" />
                <div className="bg-white px-8 py-4 border-4 border-yellow-400 shadow-[0_0_30px_rgba(255,215,0,0.6)] rounded-xl rotate-[-5deg]">
                    <span className="text-8xl md:text-9xl text-pink-600 display-font">18</span>
                </div>
                <div className="text-center mt-4 font-hand text-xl text-purple-600 font-bold bg-white/80 rounded-full px-4">
                    永远十八岁!
                </div>
             </div>
          </motion.div>
        )}

        <AnimatePresence>
          {step >= 1 && step < 4 && (
            <motion.div
              initial={{ x: 500 }}
              animate={{ x: 0 }}
              exit={{ x: -800, opacity: 0 }}
              className="absolute bottom-10 right-0 md:right-20 z-40"
            >
              <RabbitIcon expression="crazy" className="w-56 h-56 drop-shadow-2xl" color="#ffffff" />
              <div className="bg-white p-3 rounded-2xl border-4 border-pink-300 absolute -top-16 -left-20 w-48 text-center shadow-xl">
                 <p className="font-hand font-bold text-lg text-pink-600">Objection! 😱</p>
                 <p className="text-xs text-gray-500">Princesses don't turn 21!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
};

const GalleryRoom = () => (
    <div className="w-full h-full relative overflow-hidden">
       <div className="absolute top-20 left-0 right-0 text-center pointer-events-none z-10">
          <h2 className="text-3xl text-pink-400 font-hand opacity-50 shadow-white drop-shadow-md">Memory Palace</h2>
          <p className="text-sm text-pink-300">Drag items to find hidden gems!</p>
       </div>
       {STICKER_DATA.map(sticker => <Sticker key={sticker.id} data={sticker} />)}
       {PHOTO_DATA.map((photo, i) => <PhotoCard key={photo.id} photo={photo} index={i} />)}
    </div>
);

const GiftRoom = ({ giftOpened, setGiftOpened, fireConfetti }: { giftOpened: boolean, setGiftOpened: (v: boolean) => void, fireConfetti: () => void }) => (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-y-auto overflow-x-hidden p-4">
       <h2 className={`text-4xl text-purple-500 display-font mb-4 drop-shadow-sm ${giftOpened ? 'hidden md:block' : ''}`}>The Royal Treasury</h2>
       
       <motion.div 
         className="relative cursor-pointer w-full flex flex-col items-center justify-center flex-1"
         onClick={() => {
            if (!giftOpened) {
                setGiftOpened(true);
                fireConfetti();
            }
         }}
       >
          {!giftOpened ? (
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center"
              >
                  <RoyalGiftBox />
                  <div className="mt-8 text-pink-400 font-bold text-xl animate-pulse">Tap to Open</div>
              </motion.div>
          ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center w-full max-w-md pb-24 md:pb-0"
              >
                  <div className="relative shrink-0">
                     <div className="absolute -inset-10 bg-yellow-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
                     <Crown size={80} className="text-yellow-500 drop-shadow-2xl relative z-10" fill="#FFD700" />
                  </div>
                  
                  <div className="mt-4 bg-white/95 p-5 md:p-8 rounded-2xl shadow-2xl w-full text-center border-4 border-double border-yellow-300 relative">
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-yellow-100 p-2 rounded-full border-2 border-yellow-300">
                            <Crown size={20} className="text-yellow-600" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-hand text-pink-600 mb-4 font-bold mt-2">✨ 公主殿下的新岁以此 ✨</h3>
                        <div className="text-slate-700 space-y-3 font-hand text-base md:text-lg text-left leading-relaxed">
                            <p className="flex items-start gap-3">
                                <span className="text-xl shrink-0">💰</span>
                                <span><strong className="text-pink-500">金帛充盈：</strong>愿你荷包鼓鼓，不仅是财富，更是行走世间的底气。</span>
                            </p>
                            <p className="flex items-start gap-3">
                                <span className="text-xl shrink-0">📚</span>
                                <span><strong className="text-pink-500">学业精进：</strong>愿学海泛舟，智慧如烛，照亮通往梦想的坦途。</span>
                            </p>
                            <p className="flex items-start gap-3">
                                <span className="text-xl shrink-0">🚀</span>
                                <span><strong className="text-pink-500">职途顺遂：</strong>愿初入职场，如鱼得水，万事顺遂，未来可期。</span>
                            </p>
                            <p className="flex items-start gap-3">
                                <span className="text-xl shrink-0">🥰</span>
                                <span><strong className="text-pink-500">福气满满：</strong>愿岁月温柔，养得脸庞圆润，那是被爱滋养的证明。</span>
                            </p>
                        </div>
                  </div>
              </motion.div>
          )}
       </motion.div>
    </div>
);

const Flame = () => (
  <motion.div
    className="w-4 h-6 md:w-6 md:h-10 relative origin-bottom"
    animate={{ 
        scaleY: [1, 1.2, 0.9, 1.1],
        rotate: [-5, 5, -3, 3],
    }}
    transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut" }}
  >
      <div className="absolute inset-0 bg-gradient-to-t from-red-500 via-orange-400 to-yellow-200 rounded-full blur-[2px]" />
      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-4 bg-white rounded-full blur-[2px] opacity-70" />
  </motion.div>
);

const Cake = () => (
    <div className="relative w-64 h-64 md:w-80 md:h-80 pointer-events-none select-none">
        <svg className="w-full h-full drop-shadow-2xl filter" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Gradients */}
            <defs>
                <linearGradient id="cakeGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#F9A8D4" /> 
                    <stop offset="0.5" stopColor="#EC4899" /> 
                    <stop offset="1" stopColor="#F9A8D4" />
                </linearGradient>
                <linearGradient id="plateGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#94A3B8" />
                    <stop offset="0.5" stopColor="#CBD5E1" />
                    <stop offset="1" stopColor="#94A3B8" />
                </linearGradient>
            </defs>

            {/* Plate */}
            <ellipse cx="100" cy="175" rx="85" ry="18" fill="url(#plateGradient)" />
            <ellipse cx="100" cy="172" rx="75" ry="14" fill="#F8FAFC" />

            {/* Bottom Tier */}
            <path d="M45 130 L45 155 Q100 180 155 155 L155 130" fill="url(#cakeGradient)" />
            <path d="M45 130 Q100 150 155 130" fill="#DB2777" opacity="0.3" />
            
            {/* Drips Bottom */}
            <path d="M44 130 Q55 145 66 130 T88 130 T110 140 T132 130 T156 130" fill="#FFF" stroke="#FCE7F3" strokeWidth="1" />
            <ellipse cx="100" cy="130" rx="55" ry="10" fill="#FFF" />

            {/* Top Tier */}
            <path d="M65 95 L65 120 Q100 135 135 120 L135 95" fill="url(#cakeGradient)" />
            
            {/* Drips Top */}
            <path d="M64 95 Q75 110 86 95 T108 95 T136 95" fill="#FFF" stroke="#FCE7F3" strokeWidth="1" />
            <ellipse cx="100" cy="95" rx="35" ry="8" fill="#FFF" />

            {/* Decorations */}
            <circle cx="80" cy="100" r="4" fill="#EF4444" />
            <circle cx="100" cy="103" r="4" fill="#FCD34D" />
            <circle cx="120" cy="100" r="4" fill="#EF4444" />

            {/* Candle Sticks (1 and 8 shapes) */}
            {/* Number 1 */}
            <rect x="85" y="65" width="6" height="25" fill="#60A5FA" rx="1" stroke="#2563EB" strokeWidth="0.5" />
            {/* Number 8 (Two circles) */}
            <circle cx="110" cy="85" r="5" fill="#60A5FA" stroke="#2563EB" strokeWidth="0.5" />
            <circle cx="110" cy="74" r="4" fill="#60A5FA" stroke="#2563EB" strokeWidth="0.5" />
        </svg>

        {/* Flames Positioned on candles */}
        <div className="absolute top-[28%] left-[43%] -translate-x-1/2">
             <Flame />
        </div>
        <div className="absolute top-[31%] left-[55%] -translate-x-1/2">
             <Flame />
        </div>
    </div>
);

const PartyRoom = ({ bouncedRabbits, spawnRabbit, fireConfetti }: { bouncedRabbits: RabbitState[], spawnRabbit: () => void, fireConfetti: () => void }) => (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-black pb-28">
      {/* Foreground bouncing rabbits */}
      {bouncedRabbits.map((rabbit) => (
        <div 
          key={rabbit.id}
          className="absolute pointer-events-none z-50"
          style={{
            left: rabbit.x,
            top: rabbit.y,
            transform: `rotate(${rabbit.rotation}deg) scale(${rabbit.scale})`
          }}
        >
          <RabbitIcon expression={rabbit.expression} className="w-20 h-20" color={rabbit.color} />
           {Math.random() > 0.8 && (
               <div className="absolute -top-12 left-10 bg-white p-2 rounded-xl text-xs font-bold border border-black whitespace-nowrap shadow-lg text-black">
                   {ROYAL_MESSAGES[Math.floor(Math.random() * ROYAL_MESSAGES.length)]}
               </div>
           )}
        </div>
      ))}

      {/* Cake Container */}
       <motion.div 
          className="relative z-40 cursor-pointer group mt-10 md:mt-20"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
             fireConfetti();
             spawnRabbit();
             spawnRabbit();
             spawnRabbit();
          }}
        >
           <div className="relative p-10">
              <Cake />
              {/* Glow effect under cake */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
           </div>
        </motion.div>

        <div className="flex flex-col items-center gap-2 relative z-50 mt-4">
             <p className="text-white/80 font-hand text-sm animate-pulse tracking-widest">✨ 连续点击召唤！CLICK FAST! ✨</p>
             <button 
                onClick={() => { for(let i=0; i<8; i++) setTimeout(spawnRabbit, i * 100); }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(219,39,119,0.5)] active:scale-95 hover:scale-105 transition-all border-2 border-white/20"
            >
                Summon Subjects 🐰
            </button>
        </div>
    </div>
);

const NavBtn = ({ icon, label, isActive, onClick }: any) => (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all w-20 ${isActive ? 'text-pink-600 bg-pink-50 scale-110' : 'text-gray-400 hover:bg-gray-50'}`}
    >
        {React.cloneElement(icon, { size: 24, strokeWidth: isActive ? 2.5 : 2 })}
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
);

const CastleHub = ({ activeRoom, setActiveRoom, musicPlaying, setMusicPlaying, children }: any) => (
    <div className="w-full h-full relative bg-slate-50 overflow-hidden font-sans flex flex-col">
          {/* Top Bar */}
          <div className="bg-white/80 backdrop-blur-md p-4 shadow-sm border-b border-pink-100 flex justify-between items-center z-50 shrink-0">
             <div className="flex items-center gap-2">
                 <div className="bg-yellow-100 p-2 rounded-full"><Crown size={20} className="text-yellow-600" /></div>
                 <span className="font-hand font-bold text-pink-600 text-lg hidden sm:inline">Princess Xianxian's Castle</span>
             </div>
             <button 
                onClick={() => setMusicPlaying(!musicPlaying)}
                className={`p-2 rounded-full transition-all ${musicPlaying ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-400'}`}
             >
                <Music size={20} className={musicPlaying ? 'animate-spin' : ''} />
             </button>
          </div>

          {/* Main Stage */}
          <div className="flex-1 relative overflow-hidden">
             {children}
          </div>

          {/* Bottom Navigation */}
          <div className="bg-white/90 backdrop-blur-lg border-t border-pink-100 p-2 pb-6 safe-area-bottom z-50 shrink-0">
              <div className="flex justify-around items-center max-w-md mx-auto">
                  <NavBtn 
                    icon={<Camera />} 
                    label="Memories" 
                    isActive={activeRoom === 'gallery'} 
                    onClick={() => setActiveRoom('gallery')} 
                  />
                   <NavBtn 
                    icon={<Gift />} 
                    label="Treasure" 
                    isActive={activeRoom === 'gift'} 
                    onClick={() => setActiveRoom('gift')} 
                  />
                   <NavBtn 
                    icon={<PartyPopper />} 
                    label="Garden" 
                    isActive={activeRoom === 'party'} 
                    onClick={() => setActiveRoom('party')} 
                  />
              </div>
          </div>
    </div>
);

// --- MAIN APP ---

const App: React.FC = () => {
  const [scene, setScene] = useState<'intro' | 'correction' | 'hub'>('intro');
  const [activeRoom, setActiveRoom] = useState<RoomType>('gallery');
  const [bouncedRabbits, setBouncedRabbits] = useState<RabbitState[]>([]);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  
  const animationRef = useRef<number>(0);

  // --- Logic: Confetti Cannon ---
  const fireConfetti = (originX = 0.5, originY = 0.5) => {
    if (window.confetti) {
      window.confetti({
        particleCount: 150,
        spread: 100,
        origin: { x: originX, y: originY },
        colors: ['#FF69B4', '#FFB6C1', '#FFD700', '#9370DB', '#FFFFFF'],
        gravity: 0.8,
        scalar: 1.2,
        shapes: ['circle', 'star'],
      });
    }
  };

  // --- Logic: Sequence Control ---
  useEffect(() => {
    if (scene === 'intro') {
      const timer = setTimeout(() => {
        setScene('correction');
      }, 3000); 
      return () => clearTimeout(timer);
    }
  }, [scene]);

  // --- Logic: Bouncing Rabbits Physics ---
  const spawnRabbit = () => {
    const color = RABBIT_COLORS[Math.floor(Math.random() * RABBIT_COLORS.length)];
    const expression = RABBIT_EXPRESSIONS[Math.floor(Math.random() * RABBIT_EXPRESSIONS.length)];
    
    const newRabbit: RabbitState = {
      id: Date.now(),
      x: Math.random() * (window.innerWidth - 50),
      y: window.innerHeight + 50,
      vx: (Math.random() - 0.5) * 15,
      vy: -Math.random() * 20 - 10,
      rotation: 0,
      scale: 0.5 + Math.random() * 0.6,
      type: Math.random() > 0.7 ? 'crazy' : 'normal',
      color,
      expression,
    };
    setBouncedRabbits(prev => [...prev, newRabbit]);
  };

  useEffect(() => {
    if (bouncedRabbits.length === 0) return;
    const updatePhysics = () => {
      setBouncedRabbits(prev => 
        prev.map(r => ({
          ...r,
          x: r.x + r.vx,
          y: r.y + r.vy,
          vy: r.vy + 0.5, // gravity
          rotation: r.rotation + r.vx * 3,
        })).filter(r => r.y < window.innerHeight + 100) 
      );
      animationRef.current = requestAnimationFrame(updatePhysics);
    };
    animationRef.current = requestAnimationFrame(updatePhysics);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, [bouncedRabbits.length]);

  return (
    <div className="w-full h-screen bg-slate-50 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {scene === 'intro' && (
          <motion.div key="intro" className="absolute inset-0 z-50">
             <IntroScene />
          </motion.div>
        )}
        {scene === 'correction' && (
          <motion.div key="correction" className="absolute inset-0 z-40">
             <CorrectionScene onComplete={() => setScene('hub')} fireConfetti={fireConfetti} />
          </motion.div>
        )}
        {scene === 'hub' && (
          <motion.div key="hub" className="absolute inset-0 z-30" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
             <CastleHub 
                activeRoom={activeRoom} 
                setActiveRoom={setActiveRoom} 
                musicPlaying={musicPlaying} 
                setMusicPlaying={setMusicPlaying}
             >
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={activeRoom}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full h-full"
                    >
                        {activeRoom === 'gallery' && <GalleryRoom />}
                        {activeRoom === 'gift' && <GiftRoom giftOpened={giftOpened} setGiftOpened={setGiftOpened} fireConfetti={fireConfetti} />}
                        {activeRoom === 'party' && <PartyRoom bouncedRabbits={bouncedRabbits} spawnRabbit={spawnRabbit} fireConfetti={fireConfetti} />}
                    </motion.div>
                </AnimatePresence>
             </CastleHub>
          </motion.div>
        )}
      </AnimatePresence>

      {musicPlaying && (
        <div className="hidden">
           <audio autoPlay loop src="https://dn720304.ca.archive.org/0/items/happy-birthday-to-you-piano-version/Happy%20Birthday%20To%20You%20%28Piano%20Version%29.mp3" /> 
        </div>
      )}
    </div>
  );
};

export default App;