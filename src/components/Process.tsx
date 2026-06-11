import { motion } from 'framer-motion';

export default function Process() {
  return (
    <section className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row bg-brand-black rounded-3xl overflow-hidden min-h-[600px]">
        <div className="md:w-[45%] p-8 md:p-16 flex flex-col justify-between text-white">
          <div>
            <h2 className="text-8xl md:text-9xl font-display leading-[0.8] mb-8">
              DISCOVER<br/>
              DESIGN<br/>
              DEVELOP
            </h2>
          </div>
          
          <div className="max-w-sm">
             <p className="text-brand-dark-gray text-sm leading-relaxed mb-6">
                Hashan collaborates closely with clients to discover the project's core objectives, target audience, and key requirements. Through deep research and user insights, he builds a strong conceptual foundation before writing any code.
             </p>
             <p className="text-brand-dark-gray text-sm leading-relaxed mb-6">
                Once the parameters are established, Hashan leverages his creative prowess to design innovative, visually captivating, and user-centric interfaces. He carefully crafts prototypes that ensure the user experience is intuitive and polished.
             </p>
             <p className="text-brand-dark-gray text-sm leading-relaxed">
                In the development phase, Hashan translates designs into robust, clean, and interactive applications. Employing modern tech stacks, rigorous testing, and seamless deployment workflows, he delivers high-performance digital solutions.
             </p>
          </div>
        </div>

        <div className="md:w-[55%] p-6 md:p-10 flex items-center justify-center">
          <div className="w-full h-full min-h-[400px] relative rounded-2xl overflow-hidden">
            <img 
              src="/src/assets/process_visual.png" 
              alt="Design Process"
              className="w-full h-full object-cover grayscale brightness-75 transition-all hover:grayscale-0 hover:brightness-100 duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent opacity-40"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
