import { motion } from 'framer-motion';
import { 
  Layout, 
  Database, 
  Palette, 
  Zap,
  Terminal,
  Server,
  Smartphone,
  Box
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Backend Development",
      icon: <Server className="text-secondary" />,
      skills: ["Django", "Express.js", "Node.js", "Django REST Framework"]
    },
    {
      title: "Frontend Development",
      icon: <Layout className="text-primary" />,
      skills: ["React.js", "HTML5", "CSS", "Bootstrap", "Responsive UI"]
    },
    {
      title: "Languages",
      icon: <Terminal className="text-purple-500" />,
      skills: ["Python", "C", "JavaScript", "SQL"]
    },
    {
      title: "Tools & DevOps",
      icon: <Box className="text-orange-500" />,
      skills: ["SQLite", "PostgreSQL", "Git", "ServiceNow", "Docker (Basic)"]
    }
  ];

  return (
    <section id="skills" className="py-32 relative bg-[#0c0c0e]">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Technical <span className="text-gradient">Arsenal</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            I leverage a modern tech stack to build robust backend systems and seamless 
            frontend experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 p-8 rounded-[2rem] border border-white/5 transition-all group border-glow"
            >
              <div className="w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                {category.icon}
              </div>
              <h3 className="text-xl mb-6 text-white">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIndex) => (
                  <span 
                    key={sIndex} 
                    className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-sm text-slate-400 group-hover:text-slate-200 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
