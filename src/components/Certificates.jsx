import { motion } from 'framer-motion';
import { Award, ExternalLink, Download } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      title: "Generative AI",
      issuer: "Google Cloud",
      date: "2024",
      link: "/documents/Generative_ai.pdf",
      icon: <Award className="text-primary" size={24} />
    },
    {
      title: "Oracle SQL",
      issuer: "Oracle",
      date: "2024",
      link: "/documents/Oracle_sql.pdf",
      icon: <Award className="text-secondary" size={24} />
    },
    {
      title: "Problem Solving (Intermediate)",
      issuer: "HackerRank",
      date: "2024",
      link: "/documents/problem_solving_intermediate certificate (1).pdf",
      icon: <Award className="text-primary" size={24} />
    },
    {
      title: "SQL (Basic)",
      issuer: "HackerRank",
      date: "2024",
      link: "/documents/sql_basic certificate (1).pdf",
      icon: <Award className="text-secondary" size={24} />
    },
    {
      title: "Programming in C",
      issuer: "NPTEL / SWAYAM",
      date: "2024",
      link: "/documents/c_certificate.pdf",
      icon: <Award className="text-primary" size={24} />
    }
  ];

  return (
    <section id="certificates" className="py-32 bg-[#09090b]">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <h2 className="text-4xl md:text-5xl mb-6">Honors & <span className="text-gradient">Certificates</span></h2>
          <p className="text-slate-400 text-lg">
            Professional certifications and recognitions I've earned throughout my academic 
            and technical journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5 hover:border-primary/20 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  {cert.icon}
                </div>
                <div className="flex gap-2">
                  <a 
                    href={cert.link} 
                    target="_blank"
                    className="p-2 text-slate-400 hover:text-white transition-colors"
                    title="View Certificate"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <a 
                    href={cert.link} 
                    download
                    className="p-2 text-slate-400 hover:text-white transition-colors"
                    title="Download"
                  >
                    <Download size={18} />
                  </a>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                <span>{cert.issuer}</span>
                <span className="w-1 h-1 bg-slate-700 rounded-full" />
                <span>{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
