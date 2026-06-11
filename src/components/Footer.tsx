import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer id="contact" className="px-6 md:px-12 pb-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-gray rounded-[2rem] p-12 md:p-24 mb-24">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="flex items-start gap-8">
                <ArrowUpRight size={80} strokeWidth={1} />
                <h2 className="text-6xl md:text-8xl font-display uppercase leading-tight">
                  Let's work<br/>together
                </h2>
              </div>
              
              <a 
                href="https://wa.me/94710497858"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-black text-white px-12 py-5 rounded-full uppercase text-xs tracking-widest font-semibold hover:scale-105 transition-transform inline-block text-center"
              >
                Send me a message
              </a>
           </div>
        </div>

        <div className="flex flex-col gap-12 overflow-hidden w-full">
           <div className="w-full overflow-hidden whitespace-nowrap">
              <motion.div
                animate={{ x: ["-100%", "300%"] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="inline-block"
              >
                <h1 className="text-[15vw] font-display leading-[0.8] tracking-tighter uppercase">
                   HASHAN
                </h1>
              </motion.div>
           </div>
           
           <div className="flex flex-col md:flex-row justify-between items-end md:items-center pt-8 border-t border-brand-black/10 gap-8">
              <p className="text-[10px] uppercase tracking-widest text-brand-dark-gray">
                © {currentYear} Design by Hashan. All rights reserved.
              </p>
              
              <div className="flex gap-8 text-[10px] uppercase tracking-widest font-semibold">
                <a href="#" className="hover:opacity-60 transition-opacity">Awwwards</a>
                <a href="#" className="hover:opacity-60 transition-opacity">Dribbble</a>
                <a href="#" className="hover:opacity-60 transition-opacity">Instagram</a>
                <a href="#" className="hover:opacity-60 transition-opacity">LinkedIn</a>
              </div>
           </div>
        </div>
      </div>
    </footer>
  );
}
