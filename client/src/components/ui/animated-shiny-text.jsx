import { motion } from 'framer-motion';

export const AnimatedShinyText = ({ children, className }) => {
  return (
    <div className="relative inline-block">
      <motion.span
        initial={{ backgroundPosition: '0 50%' }}
        animate={{ backgroundPosition: '100% 50%' }}
        transition={{
          repeat: Infinity,
          repeatType: 'loop',
          duration: 3,
          ease: 'linear',
        }}
        className={`inline-block bg-[linear-gradient(90deg,#FFD700_0%,#FFB6C1_20%,#87CEEB_40%,#98FB98_60%,#FFD700_80%,#FFB6C1_100%)] bg-[length:200%_100%] bg-clip-text text-transparent ${className}`}
      >
        {children}
      </motion.span>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-30 mix-blend-overlay pointer-events-none" />
    </div>
  );
};