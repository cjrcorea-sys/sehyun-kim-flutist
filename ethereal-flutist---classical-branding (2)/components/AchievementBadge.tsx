
import React, { useState, useEffect } from 'react';

const AchievementBadge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Floating Badge */}
      <div 
        className={`fixed bottom-32 left-10 z-[80] transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}
      >
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-4 bg-white/90 backdrop-blur-md border border-gold/30 pl-6 pr-8 py-4 rounded-full shadow-2xl hover:scale-105 hover:bg-white transition-all duration-500"
        >
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-white shadow-lg group-hover:rotate-[360deg] transition-transform duration-1000">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
            </svg>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-[9px] uppercase tracking-[0.3em] text-gold font-bold">Success Story</span>
            <span className="text-xs font-serif text-charcoal font-bold italic">Proven Results 2026</span>
          </div>
          {/* Subtle pulse effect */}
          <div className="absolute inset-0 rounded-full bg-gold/5 animate-ping -z-10"></div>
        </button>
      </div>

      {/* Elegant Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <div 
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-md animate-[fade-in_0.5s_ease-out]"
            onClick={() => setIsOpen(false)}
          ></div>
          
          <div className="relative bg-white w-full max-w-2xl overflow-hidden rounded-sm shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] animate-[scale-up_0.6s_cubic-bezier(0.16,1,0.3,1)]">
            {/* Modal Header Decoration */}
            <div className="h-2 w-full bg-gold"></div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-charcoal transition-colors z-10"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="p-12 md:p-20 flex flex-col items-center text-center">
              <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-8">The Power of Authentic Education</span>
              
              <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-10 leading-tight">
                압도적인 입시 결과 <br/>
                <span className="italic text-gold opacity-80 font-normal">Proven Results</span>
              </h2>

              <div className="w-24 h-[1px] bg-gray-100 mb-12"></div>

              <p className="text-gray-500 font-light text-lg mb-16 leading-relaxed max-w-md">
                김세현 플루티스트의 교육 철학은 단순한 테크닉 전수를 넘어 <br className="hidden md:block"/> 실질적인 결과로 그 가치를 증명합니다.
              </p>

              <div className="space-y-12 w-full">
                <div className="group">
                  <span className="block text-gold font-serif text-5xl mb-4 italic transition-transform group-hover:scale-110 duration-500">2026</span>
                  <p className="text-xl md:text-2xl font-serif text-charcoal font-medium">서울대학교 음악대학 합격생 배출</p>
                </div>

                <div className="group">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400">The Legend</span>
                    <p className="text-xl md:text-2xl font-serif text-charcoal font-medium leading-relaxed">
                      선화예고 역사상 수십년 만의 <br/>
                      <span className="text-gold italic">'재학생 서울대 합격'</span> 신화 달성
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-20">
                <a 
                  href="#contact" 
                  onClick={() => setIsOpen(false)}
                  className="inline-block bg-charcoal text-white uppercase tracking-[0.4em] text-[10px] px-12 py-5 hover:bg-gold transition-all duration-500"
                >
                  Inquiry for Lessons
                </a>
              </div>
            </div>

            {/* Background Text Decoration */}
            <div className="absolute -bottom-10 -right-10 text-[120px] font-serif font-bold text-gray-50 -z-10 pointer-events-none select-none italic opacity-50">
              SNU
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AchievementBadge;
