import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SplashScreen = ({ onFinish }) => {
  const [show, setShow] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setShow(false);
    const finishTimer = setTimeout(onFinish, 500);
    return () => clearTimeout(finishTimer);
  }, 4000);

  return () => clearTimeout(timer);
}, [onFinish]);


  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 bg-gradient-to-b from-[#010409] via-[#020B23] to-[#011d28] flex flex-col items-center justify-center text-white"
        >
          {/* Animated Logo */}
          <motion.img
            src="/logo.svg"
            alt="Setspace Logo"
            className="h-32 w-60 drop-shadow-2xl mb-6"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {/* Tagline */}
          <motion.p
            className="text-xl text-gray-300 italic tracking-wide text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Every Detail Matters. Every Room Counts.
          </motion.p>

          {/* Loading Bar at bottom */}
          <motion.div
            className="absolute bottom-40 w-1/2 h-4 bg-white/10 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#00B4DB] via-[#4FC3F7] to-[#0083B0] shadow-lg"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
