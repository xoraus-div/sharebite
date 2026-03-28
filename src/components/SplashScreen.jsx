import { useEffect } from 'react';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';

// Two receipt halves fanning apart from a shared centre
function SharebiteLogo({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Left half */}
      <g transform="rotate(-10, 50, 58)">
        <rect x="22" y="18" width="26" height="40" rx="2" fill="rgba(255,255,255,0.08)" stroke="#C4973B" strokeWidth="2"/>
        <line x1="28" y1="30" x2="42" y2="30" stroke="#C4973B" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
        <line x1="28" y1="38" x2="40" y2="38" stroke="#C4973B" strokeWidth="1.2" strokeLinecap="round" opacity="0.3"/>
      </g>
      {/* Right half */}
      <g transform="rotate(10, 50, 58)">
        <rect x="52" y="18" width="26" height="40" rx="2" fill="rgba(255,255,255,0.08)" stroke="#C4973B" strokeWidth="2"/>
        <line x1="58" y1="30" x2="72" y2="30" stroke="#C4973B" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
        <line x1="58" y1="38" x2="70" y2="38" stroke="#C4973B" strokeWidth="1.2" strokeLinecap="round" opacity="0.3"/>
      </g>
      {/* Split line */}
      <line x1="50" y1="14" x2="50" y2="70" stroke="#C4973B" strokeWidth="1.5" strokeDasharray="3 4" strokeLinecap="round"/>
    </svg>
  );
}

export default function SplashScreen() {
  const { setScreen } = useStore();

  useEffect(() => {
    const timer = setTimeout(() => setScreen('roleSelect'), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1a3d2e 0%, #2D4A3E 45%, #3d6b52 100%)' }}>

      {/* Subtle noise texture overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.06) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(196,151,59,0.08) 0%, transparent 50%)' }} />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-6">

        {/* Logo */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}>
          <SharebiteLogo size={120} />
        </motion.div>

        {/* Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center gap-2">
          <div className="flex items-baseline">
            <span className="text-[42px] font-black tracking-tight leading-none text-white">share</span>
            <span className="text-[42px] font-black tracking-tight leading-none" style={{ color: '#C4973B' }}>bite</span>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-[11px] tracking-[0.3em] uppercase font-light"
            style={{ color: 'rgba(255,255,255,0.45)' }}>
            dining together, simplified
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Loading indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-14 flex gap-1.5">
        {[0, 1, 2].map(i => (
          <motion.div key={i}
            className="w-1 h-1 rounded-full"
            style={{ background: '#C4973B' }}
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.22, ease: 'easeInOut' }} />
        ))}
      </motion.div>
    </div>
  );
}
