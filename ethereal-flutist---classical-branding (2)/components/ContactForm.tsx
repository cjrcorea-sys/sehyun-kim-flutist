
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'performance',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('문의가 성공적으로 접수되었습니다. 김세현 플루티스트 팀에서 곧 연락드리겠습니다.');
    setFormData({ name: '', email: '', type: 'performance', message: '' });
  };

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-[1400px] mx-auto mb-32">
            <div className="text-center mb-24">
                <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold">Lessons & Masterclass</span>
                <h2 className="text-4xl md:text-6xl font-serif mt-6 leading-tight">베를린 필하모닉이 선택한 <br/> 정통 독일 교수법, 그 깊이를 전수합니다.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                {/* Authentic Technique */}
                <div className="p-12 border border-gray-100 hover:border-gold/30 hover:shadow-2xl hover:scale-[1.05] transition-all duration-700 group rounded-lg bg-[#fcfcfc] hover:bg-white">
                    <div className="w-20 h-20 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-10 group-hover:bg-gold transition-all duration-500 shadow-xl">
                        <span className="font-serif text-3xl">01</span>
                    </div>
                    <h3 className="font-serif text-3xl mb-6 group-hover:text-gold transition-colors">Authentic Technique</h3>
                    <p className="text-lg text-gray-500 leading-relaxed font-light">베를린 필하모닉 카라얀 아카데미에서 체득한 최정상급 사운드와 풍부한 배음(Overtones)의 비밀을 나눕니다.</p>
                </div>
                
                {/* Entrance Strategies */}
                <div className="p-12 border border-gray-100 hover:border-gold/30 hover:shadow-2xl hover:scale-[1.05] transition-all duration-700 group rounded-lg bg-[#fcfcfc] hover:bg-white">
                    <div className="w-20 h-20 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-10 group-hover:bg-gold transition-all duration-500 shadow-xl">
                        <span className="font-serif text-3xl">02</span>
                    </div>
                    <h3 className="font-serif text-3xl mb-6 group-hover:text-gold transition-colors">Entrance Strategies</h3>
                    <p className="text-lg text-gray-500 leading-relaxed font-light">한국예술종합학교 및 주요 예고 출강 경험을 바탕으로 한 예중·예고·음대 입시 맞춤형 전략 코칭.</p>
                </div>

                {/* Audition Prep */}
                <div className="p-12 border border-gray-100 hover:border-gold/30 hover:shadow-2xl hover:scale-[1.05] transition-all duration-700 group rounded-lg bg-[#fcfcfc] hover:bg-white">
                    <div className="w-20 h-20 bg-gray-900 text-white rounded-full flex items-center justify-center mx-auto mb-10 group-hover:bg-gold transition-all duration-500 shadow-xl">
                        <span className="font-serif text-3xl">03</span>
                    </div>
                    <h3 className="font-serif text-3xl mb-6 group-hover:text-gold transition-colors">Audition Prep</h3>
                    <p className="text-lg text-gray-500 leading-relaxed font-light">유학 준비생 및 오케스트라 오디션을 위한 시대별 해석과 오케스트라 엑섭(Excerpt) 집중 트레이닝.</p>
                </div>
            </div>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-24 border-t border-gray-100 pt-32">
          <div className="md:w-1/3">
            <span className="text-gold uppercase tracking-widest text-xs">Direct Inquiry</span>
            <h2 className="text-5xl font-serif mt-4 mb-10 text-gray-900">Inquiry</h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-12 font-light">
              단순히 악기를 다루는 법을 넘어, 정통의 소리와 음악의 정수를 나누고자 합니다. 
              레슨 및 연주 협연 문의는 아래 양식을 이용해 주세요.
            </p>
            <div className="space-y-6 text-base text-gray-700">
              <div className="flex flex-col">
                <span className="text-gray-400 text-[10px] uppercase tracking-[0.3em] mb-2">Email Official</span>
                <p className="font-medium text-xl">contact@sehyunkimflute.com</p>
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3 font-bold">성함 (Full Name)</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-gray-50 border-none px-6 py-4 focus:ring-1 focus:ring-gold transition-all text-lg"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3 font-bold">이메일 (Email)</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-gray-50 border-none px-6 py-4 focus:ring-1 focus:ring-gold transition-all text-lg"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3 font-bold">문의 유형 (Inquiry Type)</label>
                <select 
                  className="w-full bg-gray-50 border-none px-6 py-4 focus:ring-1 focus:ring-gold transition-all appearance-none text-lg"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option value="performance">공연 및 협연 문의 (Performance)</option>
                  <option value="lesson">입시/유학/오케스트라 레슨 (Lessons)</option>
                  <option value="masterclass">마스터클래스 요청 (Masterclass)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3 font-bold">상세 내용 (Message)</label>
                <textarea 
                  rows={6}
                  required
                  placeholder="입시 준비 여부, 레슨 희망 곡목 혹은 공연 기획 내용을 상세히 적어주세요."
                  className="w-full bg-gray-50 border-none px-6 py-4 focus:ring-1 focus:ring-gold transition-all placeholder:text-gray-300 text-lg"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-gray-900 text-white uppercase tracking-[0.4em] text-sm font-bold py-6 hover:bg-gold transition-all duration-500 shadow-2xl hover:-translate-y-1"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
