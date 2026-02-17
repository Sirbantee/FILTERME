import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 rounded-full bg-accent/20 animate-pulse-ring" style={{ width: 96, height: 96, margin: -12 }} />
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-accent">
            <Shield className="h-9 w-9 text-accent-foreground" strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-2 text-3xl font-bold tracking-tight text-primary-foreground"
        >
          filterME
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mb-10 text-sm text-primary-foreground/60"
        >
          Digital wellness for families
        </motion.p>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 200 }}
          transition={{ delay: 0.9 }}
          className="relative h-1 overflow-hidden rounded-full bg-primary-foreground/10"
          style={{ width: 200 }}
        >
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full bg-accent"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.1 }}
          className="mt-4 text-xs text-primary-foreground/40"
        >
          Securing your family
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
};

export default SplashScreen;
