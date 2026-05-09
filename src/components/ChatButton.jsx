import React from 'react';
import { motion } from 'framer-motion';

export default function ChatButton({ onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Open chat"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-shadow"
    >
      <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
      <span className="text-sm font-medium">Ask my AI</span>
    </motion.button>
  );
}
