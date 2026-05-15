const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-[#09090b] border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-6">
          <a href="#" className="text-2xl font-display font-black tracking-tighter">
            <span className="text-gradient">BABITHA</span>
            <span className="text-white">.</span>
          </a>
        </div>
        <p className="text-slate-400 text-sm">
          &copy; {currentYear} Babitha Esther Rani Anguluri. All rights reserved.
        </p>
        <p className="text-slate-500 text-xs mt-2">
          Designed with ❤️ for high performance & modern aesthetics.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
