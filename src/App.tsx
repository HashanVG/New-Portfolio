/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Works from './components/Works';
import Process from './components/Process';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 25);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative font-sans overflow-x-hidden">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ 
              y: "-100%",
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
            }}
            className="fixed inset-0 z-[100] bg-brand-black flex flex-col items-center justify-center"
          >
            <div className="relative flex flex-col items-center">
              <div className="overflow-hidden mb-2">
                <motion.div
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: "circOut" }}
                  className="text-white font-display text-5xl md:text-8xl tracking-[0.2em] uppercase flex"
                >
                  {"HASHAN".split("").map((char, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <div className="flex items-center gap-4 mt-4">
                <div className="w-12 h-px bg-white/20" />
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-white font-mono text-sm tracking-widest"
                >
                  {count.toString().padStart(2, '0')}%
                </motion.div>
                <div className="w-12 h-px bg-white/20" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 text-[10px] uppercase tracking-[0.4em] text-brand-dark-gray"
            >
              Creative Portfolio / 2026
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          <Hero portraitUrl="/src/assets/hashan.png" />
          <div className="relative z-10 bg-white">
            <About />
            <Works />
            <div className="h-32"></div> {/* Spacing */}
            <Process />
            <div className="h-32"></div> {/* Spacing */}
            <Footer />
          </div>
        </motion.main>
      )}
    </div>
  );
}
