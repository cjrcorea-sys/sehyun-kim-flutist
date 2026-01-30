
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PerformanceList from './components/PerformanceList';
import Gallery from './components/Gallery';
import MediaVault from './components/MediaVault';
import SocialArchive from './components/SocialArchive';
import ContactForm from './components/ContactForm';
import GeminiBot from './components/GeminiBot';
import AchievementBadge from './components/AchievementBadge';
import { SOCIAL_LINKS } from './constants.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PerformanceList />
        <MediaVault />
        <Gallery />
        <SocialArchive />
        <ContactForm />
      </main>
      
      <footer className="bg-gray-900 text-gray-400 py-16 px-6 border-t border-gray-800">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
            <div className="text-center md:text-left">
              <span className="text-2xl font-serif text-white tracking-widest">Sehyun Kim</span>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold mt-2">Classical Flutist | Berlin Philharmonic Legacy</p>
              <p className="text-xs mt-4 text-gray-500 max-w-xs leading-loose">
                베를린 필하모닉 카라얀 아카데미 출신. <br /> 
                한국 클래식 음악계를 이끄는 역사적 음색의 플루티스트.
              </p>
            </div>
            
            <div className="flex space-x-12 text-[10px] uppercase tracking-[0.3em] font-medium">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold transition-colors">Instagram</a>
              <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold transition-colors">YouTube</a>
              <a href={SOCIAL_LINKS.dch} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold transition-colors">Digital Concert Hall</a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest">
            <p>© 2024 Flutist Sehyun Kim. All Rights Reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <GeminiBot />
      <AchievementBadge />
    </div>
  );
};

export default App;
