import React, { useState } from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'GraphicHunters',
    category: 'Design & Development',
    img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Andy Llord',
    category: 'Web and Strategy',
    img: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'AVVD',
    category: 'Film Production',
    img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop'
  }
];

export default function Works() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-white text-brand-black" onMouseMove={handleMouseMove}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <div className="flex items-center gap-4 mb-4">
               <span className="w-12 h-px bg-brand-black/20"></span>
               <p className="text-[10px] uppercase tracking-widest text-brand-dark-gray">Selected Works</p>
            </div>
            
            <p className="text-xl md:text-2xl max-w-md">
              Hashan brings immense value to every project, consistently exceeding client expectations and setting new standards in the world of freelance design and development.
            </p>
          </div>

          <div className="hidden md:flex flex-col items-center gap-4">
             <div className="w-40 h-40 border border-brand-black/10 rounded-full flex items-center justify-center text-[10px] uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all cursor-pointer">
                Get in touch
             </div>
          </div>
        </div>

        <div className="border-t border-brand-black/10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="relative py-12 border-b border-brand-black/10 flex justify-between items-center group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <h3 className="text-6xl md:text-8xl font-display uppercase transition-all group-hover:translate-x-4">
                {project.title}
              </h3>
              <p className="text-sm uppercase tracking-widest text-brand-dark-gray">
                {project.category}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
            <button className="text-[10px] uppercase tracking-[0.2em] font-medium border-b border-brand-black pb-2 hover:opacity-60 transition-opacity">
              View all our work
            </button>
        </div>
      </div>

      {/* Floating Image Preview */}
      {hoveredIndex !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed pointer-events-none z-40 w-64 h-48 overflow-hidden rounded-lg shadow-2xl"
          style={{ 
            left: mousePos.x + 20, 
            top: mousePos.y - 100
          }}
        >
          <img 
            src={projects[hoveredIndex].img} 
            alt={projects[hoveredIndex].title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}
    </section>
  );
}
