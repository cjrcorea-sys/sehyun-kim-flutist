
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background with subtle zoom animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1590059536214-722650085a5a?auto=format&fit=crop&q=90&w=2400" 
          alt="Classical Flute Performance Atmosphere" 
          className="w-full h-full object-cover grayscale opacity-40 scale-110 animate-[zoom-slow_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-8 md:px-16 flex flex-col items-center">
        <div className="overflow-hidden mb-6">
          <p className="text-gold uppercase tracking-[0.6em] text-[10px] md:text-xs font-semibold animate-[slide-up_1s_ease-out]">
            Berlin Philharmonic Karajan Academy Member
          </p>
        </div>
        
        <h1 className="text-white text-center flex flex-col items-center">
          <span className="text-[12px] md:text-[14px] uppercase tracking-[0.4em] mb-4 opacity-70">The Principal Flutist</span>
          <span className="text-6xl md:text-[140px] font-serif leading-none mb-4 italic opacity-90">Sehyun Kim</span>
          <div className="flex items-center gap-6 mt-2">
            <div className="hidden md:block w-32 h-[1px] bg-white/30"></div>
            <span className="text-xl md:text-4xl font-serif text-gold italic font-light">Grace & Perfection</span>
            <div className="hidden md:block w-32 h-[1px] bg-white/30"></div>
          </div>
        </h1>

        <div className="mt-16 max-w-2xl text-center">
          <p className="text-gray-400 font-light text-sm md:text-lg leading-relaxed mb-12 tracking-wide">
            "베를린 필하모닉 카라얀 아카데미 관악 부문 한국인 최초 합격"<br/>
            정통 독일의 깊이 있는 배음과 세계 정상의 무대에서 증명된 역사적 음색.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <a href="#performances" className="group relative px-12 py-5 overflow-hidden">
              <span className="relative z-10 text-white text-[10px] uppercase tracking-[0.3em] group-hover:text-black transition-colors duration-500">Discover Journey</span>
              <div className="absolute inset-0 border border-white/30 group-hover:bg-white transition-all duration-500"></div>
            </a>
            <a href="#contact" className="group relative px-12 py-5 overflow-hidden">
              <span className="relative z-10 text-white text-[10px] uppercase tracking-[0.3em]">Curated Lessons</span>
              <div className="absolute inset-0 bg-gold translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="absolute inset-0 border border-gold"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative side text */}
      <div className="absolute right-10 bottom-24 hidden lg:block vertical-text text-white/20 text-[10px] uppercase tracking-[1em] rotate-180" style={{writingMode: 'vertical-rl'}}>
        Historical Tone & Artistic Vision
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-[10px] text-white/30 uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
