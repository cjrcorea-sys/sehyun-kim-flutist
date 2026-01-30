
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-[90] transition-all duration-700 ${isScrolled ? 'bg-white/80 backdrop-blur-xl py-5 shadow-[0_1px_0_rgba(0,0,0,0.05)]' : 'bg-transparent py-10'}`}>
      <div className="container mx-auto px-8 max-w-[1400px] flex justify-between items-center">
        <div className="flex flex-col group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
          <span className={`text-xl md:text-2xl font-serif tracking-[0.3em] uppercase transition-colors duration-500 ${isScrolled ? 'text-charcoal' : 'text-white'}`}>
            Sehyun Kim
          </span>
          <span className={`text-[9px] tracking-[0.5em] uppercase transition-opacity duration-500 ${isScrolled ? 'text-gold' : 'text-gray-400 opacity-60'}`}>
            Berlin Philharmonic Legacy
          </span>
        </div>
        
        <nav className="hidden lg:flex items-center gap-10">
          {['About', 'Performances', 'Media', 'Gallery', 'Social', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`group relative text-[13px] uppercase tracking-[0.4em] transition-colors duration-500 ${isScrolled ? 'text-charcoal' : 'text-white/80'} hover:text-gold`}
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-8">
           <button className={`text-[11px] uppercase tracking-[0.3em] border px-6 py-2 rounded-full transition-all duration-500 ${isScrolled ? 'border-charcoal text-charcoal hover:bg-charcoal hover:text-white' : 'border-white/30 text-white hover:bg-white hover:text-black'}`}>
             EN
           </button>
           <button className={`lg:hidden ${isScrolled ? 'text-charcoal' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16m-7 6h7" strokeWidth="1" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
