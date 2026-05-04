import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="loader-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
          borderRadius: ["20%", "50%", "20%"]
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          times: [0, 0.5, 1],
          repeat: Infinity
        }}
        style={{
          width: '60px',
          height: '60px',
          background: 'linear-gradient(135deg, var(--color-easy), var(--color-hard))',
          boxShadow: '0 0 20px rgba(0, 184, 163, 0.5)'
        }}
      />
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase' }}
      >
        Extracting Data...
      </motion.p>
    </div>
  );
};

export default Loader;
