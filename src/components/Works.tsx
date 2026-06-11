import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, X } from 'lucide-react';

const projects = [
  {
    title: 'Web Developer',
    category: 'React • Next.js • Tailwind',
    img: '/src/assets/web_dev_preview.png'
  },
  {
    title: 'Mobile App Developer',
    category: 'Flutter • React Native',
    img: '/src/assets/mobile_dev_preview.png'
  },
  {
    title: 'Standalone App Developer',
    category: 'C# • Java • Desktop',
    img: '/src/assets/standalone_dev_preview.png'
  },
  {
    title: 'Multimedia Designer',
    category: 'UI/UX • Figma • Motion Graphics',
    img: '/src/assets/multimedia_preview.png'
  }
];

const githubProjects = [
  {
    title: 'TrackIT',
    description: 'A productivity and goal tracking web application designed to help users organize their daily tasks and progress.',
    tech: 'TypeScript • PLpgSQL • Python • Other',
    githubUrl: 'https://github.com/TwIsTeDDuLan/TrackIT.git',
    img: '/src/assets/trackit.png'
  },
  {
    title: 'Farmera',
    description: 'A digital platform that brings agriculture into the digital age, offering smart tools and real-time services to help farmers manage their work efficiently.',
    tech: 'JavaScript • CSS • HTML',
    githubUrl: 'https://github.com/HashanVG/Farmera.git',
    img: '/src/assets/farmera.png'
  },
  {
    title: 'Multimedia Design',
    description: 'Professional marketing and educational flyer designs crafted to communicate course offerings, revisions, and schedules effectively.',
    tech: 'Photoshop • Canva',
    githubUrl: 'https://github.com/HashanVG/Multimidea-Designs.git',
    img: '/src/assets/multimedia_design.png'
  },
  {
    title: 'Voice-Controlled Music Player',
    description: 'An AI-powered music player application that utilizes speech recognition and natural language processing to control playback, search tracks, and manage playlists via voice commands.',
    tech: 'Python • SpeechRecognition • AI',
    githubUrl: 'https://github.com/HashanVG/Voiced-Controlled-Music-Player.git',
    img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Statistic Research Jupyter Notebook',
    description: 'A statistical research project conducted inside Jupyter Notebook, combining high-performance C language modules for computational tasks with Python for data analysis, parsing, and visualization.',
    tech: 'C • Python • Jupyter Notebook',
    githubUrl: 'https://github.com/HashanVG/final-research-project-statunity.git',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'Project Six',
    description: 'A software system application. Edit this description and repository link in Works.tsx.',
    tech: 'Java • Spring Boot • MySQL',
    githubUrl: 'https://github.com/HashanVG',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop'
  }
];


export default function Works() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showProjects, setShowProjects] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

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
              Hashan designs and builds modern web, mobile, and AI-powered applications, combining solid software engineering principles with intuitive user experiences.
            </p>
          </div>

          <div className="hidden md:flex flex-col items-center gap-4">
             <a href="#contact" className="w-40 h-40 border border-brand-black/10 rounded-full flex items-center justify-center text-[10px] uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all cursor-pointer">
                Get in touch
             </a>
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
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
            <button 
              onClick={() => setShowProjects(!showProjects)}
              className="text-[10px] uppercase tracking-[0.2em] font-medium border-b border-brand-black pb-2 hover:opacity-60 transition-opacity cursor-pointer"
            >
              {showProjects ? 'Show less' : 'View all my work'}
            </button>
        </div>

        <AnimatePresence>
          {showProjects && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
                {githubProjects.map((project, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    className="bg-brand-gray rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md hover:scale-[1.02] transition-all border border-brand-black/5"
                  >
                    <div>
                      <div 
                        onClick={() => setActiveImage(project.img)}
                        className="h-48 overflow-hidden relative cursor-pointer group/img"
                        title="Click to view full image"
                      >
                        <img 
                          src={project.img} 
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-gray/10 to-transparent"></div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-heading font-semibold text-lg text-brand-black">
                            {project.title}
                          </h4>
                          <a 
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-white rounded-full text-brand-black hover:bg-brand-black hover:text-white transition-colors border border-brand-black/5 flex items-center justify-center"
                            title="View on GitHub"
                          >
                            <Github size={16} />
                          </a>
                        </div>
                        <p className="text-xs text-brand-dark-gray leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="px-6 pb-6 pt-2">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.split(' • ').map((tech, tIdx) => (
                          <span key={tIdx} className="text-[9px] uppercase tracking-wider bg-white px-2.5 py-1 rounded-full text-brand-dark-gray border border-brand-black/5">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-[100] bg-brand-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl bg-brand-black flex items-center justify-center cursor-default"
            >
              <img 
                src={activeImage} 
                alt="Full project preview" 
                className="max-w-full max-h-[80vh] md:max-h-[85vh] object-contain"
              />
              <button 
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/30 text-white transition-all cursor-pointer border border-white/10 hover:scale-105"
                title="Close"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
