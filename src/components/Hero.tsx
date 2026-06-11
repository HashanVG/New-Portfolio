import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  portraitUrl?: string;
}

export default function Hero({ portraitUrl }: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = [
    "Web Developer",
    "Mobile App Developer",
    "Standalone Application Developer",
    "AI Project Developer",
    "Multimedia Designer"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-white">
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center select-none pointer-events-none opacity-5 overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-[10vw] min-w-max"
        >
          <h1 className="text-[30vw] font-display leading-none">
            HASHAN
          </h1>
          <h1 className="text-[30vw] font-display leading-none">
            HASHAN
          </h1>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between">
        {/* Left Column */}
        <div className="md:w-1/3 mb-12 md:mb-0">
          <div className="space-y-1">
            <p className="text-sm uppercase tracking-widest text-brand-dark-gray">I am</p>
            <div className="h-8 relative overflow-hidden w-full perspective-[1000px]">
              <AnimatePresence>
                <motion.p
                  key={titleIndex}
                  initial={{ opacity: 0, rotateX: -90, y: 20, filter: "blur(4px)" }}
                  animate={{ opacity: 1, rotateX: 0, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, rotateX: 90, y: -20, filter: "blur(4px)" }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="text-xl font-medium absolute top-0 left-0 whitespace-nowrap origin-center"
                >
                  {titles[titleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Center Column (Portrait) */}
        <div className="md:w-1/3 flex justify-center relative">
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-full max-w-md aspect-[3/4] relative"
          >
            {portraitUrl ? (
                <img 
                  src={portraitUrl} 
                  className="w-full h-full object-cover grayscale brightness-110 contrast-[1.1]"
                />
            ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center grayscale">
                   <span className="text-gray-400 font-display text-4xl">H</span>
                </div>
            )}
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="md:w-1/3 flex flex-col items-end">
           <div className="flex flex-col items-center gap-4 text-brand-dark-gray">
              <span className="text-[10px] uppercase tracking-widest">Scroll down</span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <ArrowDown size={20} />
              </motion.div>
           </div>
        </div>
      </div>

      {/* Overlay large marquee text */}
      <div className="absolute bottom-10 left-0 right-0 pointer-events-none overflow-hidden whitespace-nowrap z-20">
         <motion.div
           animate={{ x: ["0%", "-50%"] }}
           transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
           className="flex min-w-max"
         >
           <h2 className="text-[18vw] font-display text-brand-black leading-none px-[10vw]">
              HASHAN
           </h2>
           <h2 className="text-[18vw] font-display text-brand-black leading-none px-[10vw]">
              HASHAN
           </h2>
         </motion.div>
      </div>
    </section>
  );
}
