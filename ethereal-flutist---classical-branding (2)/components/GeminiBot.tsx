
import React, { useState, useRef, useEffect } from 'react';
import { getMusicConsultation } from '../services/geminiService';
import { ChatMessage } from '../types';

const GeminiBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: '반갑습니다. 플루티스트 김세현의 음악적 세계와 독일 정통 교수법에 대해 안내해 드리는 AI 컨시어지입니다. 무엇을 도와드릴까요?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    const response = await getMusicConsultation(input);
    setMessages(prev => [...prev, { role: 'model', content: response || "현재 연결이 원활하지 않습니다." }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      {isOpen ? (
        <div className="w-[380px] h-[600px] bg-white shadow-[0_20px_80px_rgba(0,0,0,0.15)] rounded-3xl flex flex-col overflow-hidden border border-gray-100 animate-[fade-in-up_0.5s_ease-out]">
          <div className="bg-[#1a1a1a] p-8">
            <div className="flex justify-between items-start mb-6">
              <div className="space-y-1">
                <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold">Artistic</span>
                <h3 className="text-white font-serif text-xl italic">Music Concierge</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-white/50 text-[10px] uppercase tracking-widest">Active Specialist</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-[#fafafa]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-2xl text-[13px] leading-[1.8] shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-gold text-white rounded-tr-none' 
                  : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-xl border border-gray-100 flex gap-2">
                  <div className="w-1 h-1 bg-gold rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-gold rounded-full animate-bounce [animation-delay:-0.2s]"></div>
                  <div className="w-1 h-1 bg-gold rounded-full animate-bounce [animation-delay:-0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-6 bg-white border-t border-gray-50">
            <div className="flex items-center gap-3 bg-gray-50 rounded-2xl px-5 py-3 focus-within:bg-white focus-within:ring-1 focus-within:ring-gold transition-all">
              <input 
                type="text" 
                placeholder="질문을 입력해주세요..."
                className="flex-1 text-sm border-none bg-transparent focus:ring-0 outline-none text-gray-700"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} disabled={isLoading} className="text-gold hover:scale-110 transition-transform disabled:opacity-30">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative w-20 h-20 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gold rounded-full animate-ping opacity-20"></div>
          <div className="absolute inset-0 bg-charcoal rounded-full group-hover:bg-gold transition-colors duration-500 shadow-2xl"></div>
          <svg className="relative w-8 h-8 text-white group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default GeminiBot;
