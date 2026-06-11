import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12 md:py-8 flex justify-between items-center mix-blend-difference">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-bold text-lg rounded-sm">
          H
        </div>
        <span className="hidden md:block text-white uppercase text-xs tracking-widest font-medium">DESIGN BY HASHAN</span>
      </div>
      
      <div className="hidden md:flex gap-12 text-white uppercase text-[10px] tracking-[0.2em] font-medium">
        <a href="#about" className="hover:opacity-60 transition-opacity">About</a>
        <a href="#work" className="hover:opacity-60 transition-opacity">Work</a>
        <a href="#contact" className="hover:opacity-60 transition-opacity">Contact</a>
      </div>

      <a href="#contact" className="bg-white text-black text-[10px] uppercase tracking-widest px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all text-center">
        Hire Me
      </a>
      
      <button className="md:hidden text-white">
        <Menu size={24} />
      </button>
    </nav>
  );
}
