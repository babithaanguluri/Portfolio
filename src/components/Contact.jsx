import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MessageSquare, Phone } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="text-primary" />,
      label: "Email",
      value: "babithaanguluri@gmail.com",
      href: "mailto:babithaanguluri@gmail.com"
    },
    {
      icon: <Phone className="text-secondary" />,
      label: "Phone",
      value: "+91 7416803360",
      href: "tel:+917416803360"
    },
    {
      icon: <Linkedin className="text-blue-500" />,
      label: "LinkedIn",
      value: "babitha-esther-rani",
      href: "https://www.linkedin.com/in/babitha-esther-rani-anguluri-882042292/"
    }
  ];

  return (
    <section id="contact" className="py-32 bg-[#0c0c0e]">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl mb-6">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              I'm always looking for new opportunities and collaborations. 
              Feel free to reach out through any of these platforms!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  target={info.href.startsWith('http') ? "_blank" : undefined}
                  rel={info.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-6 p-6 glass rounded-3xl border-white/5 hover:border-primary/20 transition-all group"
                >
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">{info.label}</p>
                    <p className="text-lg font-bold text-white group-hover:text-primary transition-colors">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:col-span-2 glass p-10 rounded-[3rem] border-white/5"
            >
              <form 
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message sent! (Demo)");
                }}
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-2">Message</label>
                  <textarea 
                    rows="5" 
                    className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button className="w-full btn-primary justify-center py-5 text-lg">
                    Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
