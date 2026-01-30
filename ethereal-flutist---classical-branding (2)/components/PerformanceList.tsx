
import React from 'react';
import { PERFORMANCES, EXTERNAL_LINKS } from '../constants.tsx';

const PerformanceList: React.FC = () => {
  return (
    <section id="performances" className="py-32 bg-white">
      <div className="container mx-auto px-8 max-w-[1400px]">
        
        {/* Biography: Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-32">
          <div className="lg:col-span-12 reveal">
            <span className="text-gold font-semibold uppercase tracking-[0.4em] text-[10px] block mb-6">The Heritage & Education</span>
            <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] text-charcoal mb-12">
              Mastering the <br/>
              <span className="italic text-gold/80">Authentic Sound</span>
            </h2>
            <div className="w-32 h-[2px] bg-gold mb-16"></div>
          </div>

          <div className="lg:col-span-7 space-y-12 reveal">
            <p className="text-gray-900 font-serif text-3xl md:text-5xl leading-[1.4] italic border-l-8 border-gold pl-10 tracking-wide mb-20">
              "2009년 <br/>
              베를린 필하모닉 카라얀 아카데미 <br/>
              관악 부문 한국인 최초 합격"
            </p>
            
            <div className="space-y-12">
              <p className="text-gray-600 font-light text-lg md:text-xl leading-[2.8] tracking-[0.08em] [word-spacing:0.25em] text-justify">
                플루티스트 김세현은 만 20세의 나이로 세계 최정상 <strong>베를린 필하모닉 오케스트라의 ‘카라얀 아카데미’</strong>에 한국인 관악 연주자 최초로 합격하며 한국 클래식계의 새로운 역사를 썼습니다.
              </p>

              <p className="text-gray-600 font-light text-lg md:text-xl leading-[2.8] tracking-[0.08em] [word-spacing:0.25em] text-justify">
                독일 하노버 음악대학교와 뮌헨 음악연극 대학교를 모두 수석 졸업하며, 세계적인 거장 
                <a href={EXTERNAL_LINKS.andreaLieberknecht} target="_blank" rel="noopener noreferrer" className="font-bold text-charcoal hover:text-gold underline underline-offset-8 decoration-gold/30 transition-all mx-1 px-1">Andrea Lieberknecht</a>와 
                <a href={EXTERNAL_LINKS.andreasBlau} target="_blank" rel="noopener noreferrer" className="font-bold text-charcoal hover:text-gold underline underline-offset-8 decoration-gold/30 transition-all mx-1 px-1">Andreas Blau</a>를 사사하여 유럽 본토의 풍부한 배음과 견고한 독일 사운드의 정수를 완성했습니다.
              </p>

              <p className="text-gray-500 font-light text-base md:text-lg leading-[2.8] tracking-[0.12em] [word-spacing:0.3em] text-justify">
                서울시립교향악단 부수석을 거쳐 현재 <strong>코리안쳄버오케스트라(KCO)</strong> 수석이자 <strong>한국예술종합학교</strong>를 비롯한 주요 예고에 출강 중인 김세현은, 거장들로부터 이어받은 정통 교수법을 바탕으로 학생 개개인의 잠재력을 최상으로 끌어올리는 독보적인 입시 솔루션을 제공합니다.
              </p>

              <p className="text-gray-500 font-light text-base md:text-lg leading-[2.8] tracking-[0.12em] [word-spacing:0.3em] text-justify">
                세계 최정상의 무대에서 체득한 실전 경험과 최고의 교육 환경, 이제 당신의 음악적 여정에 신뢰를 더합니다.
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-5 flex flex-col gap-12 reveal" style={{transitionDelay: '0.2s'}}>
            {/* Education Card */}
            <div className="group bg-[#fcfcfc] p-12 hover:bg-white hover:shadow-[0_48px_80px_-16px_rgba(0,0,0,0.1)] hover:scale-[1.05] transform transition-all duration-700 border border-gray-100 rounded-sm">
              <h3 className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-10 flex items-center gap-4">
                <span className="w-10 h-[1px] bg-gold/40"></span> Education
              </h3>
              <ul className="space-y-8 text-xl md:text-2xl text-gray-700 leading-relaxed">
                <li className="flex gap-6">
                  <span className="text-gold italic font-serif text-3xl">01</span>
                  <span>독일 하노버/뮌헨 국립음대 수석 졸업 <br/><span className="text-base text-gray-400 font-light">(사사: Andrea Lieberknecht)</span></span>
                </li>
                <li className="flex gap-6">
                  <span className="text-gold italic font-serif text-3xl">02</span>
                  <div>
                    <a 
                      href={EXTERNAL_LINKS.karajanAcademy} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-gold transition-colors underline underline-offset-4 decoration-gold/20 font-medium"
                    >
                      베를린 필하모닉 카라얀 아카데미 수료
                    </a>
                    <span className="block text-sm text-gray-400 mt-2 tracking-wide">(관악 부문 한국인 최초 합격 및 수료)</span>
                  </div>
                </li>
                <li className="flex gap-6">
                  <span className="text-gold italic font-serif text-3xl">03</span>
                  <a 
                    href={EXTERNAL_LINKS.seoulArtsHS} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors underline underline-offset-4 decoration-gold/20 font-medium"
                  >
                    예원학교 · 서울예술고등학교 졸업
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Experience Card */}
            <div className="group bg-[#fcfcfc] p-12 hover:bg-white hover:shadow-[0_48px_80px_-16px_rgba(0,0,0,0.1)] hover:scale-[1.05] transform transition-all duration-700 border border-gray-100 rounded-sm">
              <h3 className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-10 flex items-center gap-4">
                <span className="w-10 h-[1px] bg-gold/40"></span> Experience
              </h3>
              <ul className="space-y-8 text-xl md:text-2xl text-gray-700 leading-relaxed">
                <li className="flex gap-6">
                  <span className="text-gold italic font-serif text-3xl">01</span>
                  <a 
                    href={EXTERNAL_LINKS.kco} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors underline underline-offset-8 decoration-gold/20 font-medium"
                  >
                    코리안쳄버오케스트라(KCO) 수석
                  </a>
                </li>
                <li className="flex gap-6">
                  <span className="text-gold italic font-serif text-3xl">02</span>
                  <a 
                    href={EXTERNAL_LINKS.spo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors underline underline-offset-8 decoration-gold/20 font-medium"
                  >
                    서울시립교향악단 부수석 역임
                  </a>
                </li>
                <li className="flex gap-6">
                  <span className="text-gold italic font-serif text-3xl">03</span>
                  <div>
                    <a 
                      href={EXTERNAL_LINKS.karts} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-gold transition-colors underline underline-offset-8 decoration-gold/20 font-medium"
                    >
                      한국예술종합학교 출강
                    </a>
                    <span className="block text-sm text-gray-400 mt-2 tracking-wide">서울시립대, 선화예고 등 주요 예술학교 강사</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Schedule List: Minimal Luxury */}
        <div className="reveal mt-48">
          <div className="flex items-center gap-6 mb-20">
            <h2 className="text-5xl font-serif">The Stage Schedule</h2>
            <div className="flex-1 h-[1px] bg-gray-100"></div>
          </div>

          <div className="space-y-0">
            {PERFORMANCES.map((perf, idx) => (
              <div key={perf.id} className="group border-b border-gray-100 py-16 flex flex-col lg:flex-row items-baseline gap-12 hover:bg-gray-50/50 px-8 transition-all duration-500">
                <div className="lg:w-1/6">
                  <span className="text-gold font-serif text-4xl font-light tracking-tight">{perf.date.split(' ')[0]}</span>
                </div>
                <div className="lg:w-3/6">
                  <h3 className="text-3xl font-serif mb-4 group-hover:text-gold transition-colors leading-tight">{perf.title}</h3>
                  <p className="text-gray-400 text-[11px] uppercase tracking-[0.4em] font-medium">{perf.venue}</p>
                </div>
                <div className="lg:w-2/6 text-right flex flex-col items-end gap-6">
                  <div className="flex gap-3 flex-wrap justify-end">
                    {perf.program.map((p, i) => (
                      <span key={i} className="text-[11px] border border-gray-200 px-4 py-1.5 rounded-full text-gray-500 tracking-wide bg-white">{p.split(' - ')[0]}</span>
                    ))}
                  </div>
                  <button className="text-[11px] uppercase tracking-[0.4em] font-bold text-charcoal hover:text-gold flex items-center gap-3 group/btn">
                    Reserve Seats
                    <svg className="w-4 h-4 translate-x-0 group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceList;
