import { motion } from 'framer-motion';

export default function Process() {
  return (
    <section className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row bg-brand-black rounded-3xl overflow-hidden min-h-[600px]">
        <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-between text-white">
          <div>
            <h2 className="text-8xl md:text-9xl font-display leading-[0.8] mb-8">
              DEFINE<br/>
              DESIGN<br/>
              DELIVER
            </h2>
          </div>
          
          <div className="max-w-sm">
             <p className="text-brand-dark-gray text-sm leading-relaxed mb-6">
                Hashan collaborates closely with the client to define the project's scope, objectives, and requirements. He conducts thorough research to gain insights and clarity, setting a solid foundation for the design and development work ahead.
             </p>
             <p className="text-brand-dark-gray text-sm leading-relaxed">
                Once the project's parameters are established, Hashan leverages his creative prowess to design innovative and visually captivating solutions. He carefully crafts prototypes and user interfaces, ensuring that the design not only meets but exceeds client expectations.
             </p>
          </div>
        </div>

        <div className="md:w-1/2 relative min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1542744173-8e7e5381bb04?q=80&w=1000&auto=format&fit=crop" 
            alt="Design Process"
            className="w-full h-full object-cover grayscale brightness-75 transition-all hover:grayscale-0 hover:brightness-100 duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent opacity-40"></div>
        </div>
      </div>
    </section>
  );
}
