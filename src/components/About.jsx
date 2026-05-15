import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 bg-[#09090b]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-72 h-72 md:w-96 md:h-96"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl -z-10 animate-pulse" />
            <div className="w-full h-full rounded-[3rem] overflow-hidden border border-white/10 p-2 glass">
              <img 
                src="/avatar.png" 
                alt="Babitha Esther Rani Anguluri" 
                loading="lazy"
                className="w-full h-full object-cover rounded-[2.5rem]"
              />
            </div>
            {/* CGPA Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-6 -right-6 glass px-6 py-3 rounded-2xl border-primary/20 shadow-2xl shadow-primary/20"
            >
              <p className="text-sm font-bold text-white tracking-wider">9.04 CGPA</p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl mb-8">About <span className="text-gradient">Me</span></h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              I am Babitha Esther Rani Anguluri, a Computer Science Engineering student (2023–2027) 
              at Aditya College of Engineering and Technology. With a strong passion for 
              backend architectures and scalable systems, I am mastering frameworks like Django and Node.js.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 p-6 glass rounded-2xl border-white/5 hover:border-primary/20 transition-all">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                  <GraduationCap className="text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Education</h4>
                  <p className="text-slate-400 text-sm">B.Tech, CSE - Aditya College of Engineering</p>
                  <p className="text-slate-500 text-xs mt-1 italic">Intermediate: 95.4% | SSC: 94.67%</p>
                </div>
              </div>

              <div className="flex gap-4 p-6 glass rounded-2xl border-white/5 hover:border-primary/20 transition-all">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-secondary" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Location</h4>
                  <p className="text-slate-400 text-sm">Dwarapudi, Andhra Pradesh, 533341</p>
                </div>
              </div>

              <a 
                href="https://www.hackerrank.com/profile/babithaanguluri" 
                target="_blank" 
                className="flex gap-4 p-6 glass rounded-2xl border-white/5 hover:border-primary/20 transition-all group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                  <img src="/hackerrank.png" alt="HackerRank" className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1 flex items-center gap-2">
                    Coding Profile 
                    <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full uppercase tracking-tighter">Verified</span>
                  </h4>
                  <p className="text-slate-400 text-sm">HackerRank: @babithaanguluri</p>
                  <p className="text-primary text-xs mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Profile <ArrowRight size={12} />
                  </p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
