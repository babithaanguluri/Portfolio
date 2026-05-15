import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 2000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 2000], [0, 300]);

  return (
    <main className="relative min-h-screen bg-[#09090b] text-slate-200 overflow-x-hidden">
      <a href="#about" className="sr-only focus:not-sr-only fixed top-4 left-4 z-[100] bg-primary text-white px-4 py-2 rounded-lg">Skip to content</a>
      <div className="noise-bg" />
      {/* Global Parallax Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[20%] right-[10%] opacity-20 hidden lg:block"
        >
          <div className="w-96 h-96 border-[40px] border-primary/10 rounded-full" />
        </motion.div>
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-[20%] left-[5%] opacity-20 hidden lg:block"
        >
          <div className="w-64 h-64 border-[30px] border-secondary/10 rounded-full" />
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Certificates />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

export default App;
