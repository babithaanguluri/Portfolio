import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Code2, Terminal, FileText, Send } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const [role, setRole] = useState('Software Developer');
  const roles = ['Software Developer', 'Backend Enthusiast', 'CSE Student', 'Django Developer'];
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % roles.length;
      setRole(roles[i]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] -z-10"
      />

      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-12 h-[1px] bg-primary/50" />
            <motion.span 
              key={role}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-display font-medium tracking-widest uppercase text-sm"
            >
              {role}
            </motion.span>
            <span className="w-12 h-[1px] bg-primary/50" />
          </div>

          <h1 className="text-5xl md:text-8xl font-display font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
            Babitha Esther <br /> 
            <span className="text-gradient">Rani Anguluri</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Computer Science Engineering student specializing in <span className="text-white font-medium">Django</span>, 
            <span className="text-white font-medium"> ServiceNow</span>, and 
            <span className="text-white font-medium"> Backend Architectures</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#projects" className="btn-primary group flex items-center gap-2">
              View Projects
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/documents/23P31A05A1_Babitha.pdf" target="_blank" className="btn-outline flex items-center gap-2 group">
              <FileText size={18} className="text-primary" />
              Download Resume
            </a>
            <a href="#contact" className="px-8 py-4 glass border-white/10 text-white rounded-full font-bold hover:bg-white hover:text-black transition-all flex items-center gap-2">
              <Send size={18} />
              Contact
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
