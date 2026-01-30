
import React from 'react';
import { SOCIAL_LINKS } from '../constants.tsx';

const SocialArchive: React.FC = () => {
  const feedItems = [
    { id: 1, url: 'https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?auto=format&fit=crop&q=80&w=800', caption: 'Backstage at Berlin Philharmonie' },
    { id: 2, url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=800', caption: 'Recording Session: Mozart Concerto' },
    { id: 3, url: 'https://images.unsplash.com/photo-1465821508027-56738242295d?auto=format&fit=crop&q=80&w=800', caption: 'Autumn Recital Series 2024' },
    { id: 4, url: 'https://images.unsplash.com/photo-1573871666457-7c7329118cf9?auto=format&fit=crop&q=80&w=800', caption: 'Masterclass with Young Talents' },
  ];

  return (
    <section id="social" className="py-32 bg-white">
      <div className="container mx-auto px-8 max-w-[1400px]">
        <div className="flex flex-col lg:flex-row items-baseline justify-between mb-16 reveal">
          <div>
            <span className="text-gold font-semibold uppercase tracking-[0.4em] text-[10px] block mb-6">Connect & Follow</span>
            <h2 className="text-5xl md:text-6xl font-serif italic">Social Archive</h2>
          </div>
          <a 
            href={SOCIAL_LINKS.instagram} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-charcoal hover:text-gold transition-colors mt-8 lg:mt-0"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Follow @kim_sehyun</span>
            <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/5 transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 reveal">
          {feedItems.map((item) => (
            <div key={item.id} className="group relative aspect-square overflow-hidden bg-gray-100">
              <img 
                src={item.url} 
                alt={item.caption}
                className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 text-center">
                <p className="text-white text-xs font-light leading-relaxed tracking-wider">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center reveal">
           <div className="w-[1px] h-24 bg-gradient-to-b from-gold to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default SocialArchive;
