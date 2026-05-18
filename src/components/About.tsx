import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
        <div className="md:w-1/2">
          <div className="flex items-baseline gap-4 mb-12">
            <h2 className="text-8xl md:text-9xl font-display uppercase leading-tight">/About</h2>
            <span className="text-sm font-medium text-brand-dark-gray">02/05</span>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center border-2 border-brand-black/10 rounded-full"
          >
            <ArrowUpRight size={80} strokeWidth={1} className="text-brand-black/20" />
          </motion.div>
        </div>

        <div className="md:w-1/2 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-md"
          >
            <p className="text-xl md:text-2xl leading-relaxed mb-12">
              "Hashan is a talented Freelance Designer & Developer, known for his creative prowess and technical expertise. With a passion for crafting visually stunning and functional digital experiences, Hashan combines design aesthetics with coding finesse to bring his clients' visions to life. Whether it's building websites, designing user interfaces, or optimizing user experiences, Hashan's dedication to excellence and innovation shines through in every project he undertakes."
            </p>
            
            <div className="pt-8 border-t border-brand-black/10">
              <p className="text-[10px] uppercase tracking-widest text-brand-dark-gray">
                Currently working with Loom Corporate as a Product Designer
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
