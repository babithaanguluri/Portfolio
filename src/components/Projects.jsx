import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Django ETL Pipeline",
      description: "Production-grade ETL pipeline built with Django and custom management commands for robust data processing.",
      tech: ["Python", "Django", "ETL"],
      github: "https://github.com/babithaanguluri/Production-Grade-Django-ETL-Pipeline-with-Custom-Management-Commands",
      link: "#"
    },
    {
      title: "Library Management API",
      description: "A Library Management System API built using Django REST Framework. It handles books, members, borrowing, returning, overdue tracking, and fine calculation with complete business rules.",
      tech: ["Django REST", "Python", "PostgreSQL"],
      github: "https://github.com/babithaanguluri/Library-Management-System-API",
      link: "#"
    },
    {
      title: "CampusConnect",
      description: "A Django-based web app for managing student tasks. Staff and admins can create/assign tasks, while students can complete them and upload files. Features role-based dashboards.",
      tech: ["Django", "HTML", "SQLite"],
      github: "https://github.com/babithaanguluri/CampusConnect",
      link: "#"
    },
    {
      title: "Multi-Tenant SaaS",
      description: "Scalable multi-tenant SaaS architecture for modern web applications.",
      tech: ["JavaScript", "Node.js", "Architecture"],
      github: "https://github.com/babithaanguluri/multi-tenant-SaaS",
      link: "#"
    },
    {
      title: "CDC Pipeline",
      description: "Change Data Capture (CDC) Pipeline syncing data from PostgreSQL to a search index in real-time.",
      tech: ["Python", "PostgreSQL", "Search Index"],
      github: "https://github.com/babithaanguluri/Change-Data-Capture-CDC-Pipeline-from-PostgreSQL-to-a-Search-Index",
      link: "#"
    },
    {
      title: "Payment Gateway",
      description: "Production-Ready Payment Gateway with asynchronous processing and webhook integrations.",
      tech: ["JavaScript", "Node.js", "Webhooks"],
      github: "https://github.com/babithaanguluri/Build-Production-Ready-Payment-Gateway-with-Async-Processing-and-Webhooks",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-32 bg-[#09090b]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl mb-6">Featured <span className="text-gradient">Creations</span></h2>
            <p className="text-slate-400 text-lg">
              A collection of projects showcasing my journey from core backend systems to 
              full-stack SaaS architectures.
            </p>
          </div>
          <a href="https://github.com/babithaanguluri" className="btn-outline flex items-center gap-2 group">
            All Repositories
            <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative glass p-8 rounded-[2rem] border-white/5 hover:border-primary/30 transition-all flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 rounded-2xl hover:bg-primary/20 transition-colors group/icon"
                  aria-label={`GitHub link for ${project.title}`}
                >
                  <Github size={24} className="text-slate-400 group-hover/icon:text-primary transition-colors" />
                </a>
              </div>
              
              <h3 className="text-2xl mb-4 text-white font-display group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-slate-400 mb-8 leading-relaxed flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[10px] uppercase tracking-widest font-bold py-1.5 px-3 bg-white/5 text-slate-500 border border-white/5 rounded-full">
                    {t}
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

export default Projects;
