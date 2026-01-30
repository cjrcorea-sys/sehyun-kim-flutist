
import React, { useState } from 'react';
import { VIDEOS } from '../constants.tsx';

const MediaVault: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const mainVideo = VIDEOS[0]; // Digital Concert Hall
  const otherVideos = VIDEOS.slice(1);

  return (
    <section id="media" className="py-32 bg-black text-white overflow-hidden">
      <div className="container mx-auto px-8 max-w-[1400px]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 reveal">
          <div className="max-w-2xl">
            <span className="text-gold font-semibold uppercase tracking-[0.4em] text-[10px] block mb-6">The Art of Sound</span>
            <h2 className="text-5xl md:text-7xl font-serif leading-none italic">Media Vault</h2>
          </div>
          <p className="text-gray-500 text-sm tracking-widest uppercase mt-6 md:mt-0">Visual & Acoustic Journey</p>
        </div>

        {/* Highlight: Berlin Phil DCH */}
        <div className="relative w-full aspect-[21/9] mb-12 overflow-hidden group reveal">
          <img 
            src={mainVideo.thumbnail} 
            alt={mainVideo.title}
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-[2s] grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
             <span className="text-gold uppercase tracking-[0.5em] text-[10px] mb-4">Historical Archive</span>
             <h3 className="text-3xl md:text-5xl font-serif mb-8">{mainVideo.title}</h3>
             <a 
               href={mainVideo.url} 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 hover:bg-gold hover:border-gold transition-all duration-500"
             >
               <span className="text-[10px] uppercase tracking-widest">Watch on Digital Concert Hall</span>
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
             </a>
          </div>
        </div>

        {/* Secondary Grid: YouTube Works */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-24">
          {otherVideos.map((video) => (
            <div key={video.id} className="reveal group">
              <div className="relative aspect-video overflow-hidden bg-gray-900 border border-white/5">
                {activeVideo === video.id ? (
                  <iframe 
                    className="w-full h-full"
                    src={`${video.url}?autoplay=1`} 
                    title={video.title}
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                ) : (
                  <>
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-70 group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0"
                    />
                    <button 
                      onClick={() => setActiveVideo(video.id)}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-20 h-20 border border-white/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-2 group-hover:border-l-gold transition-colors"></div>
                      </div>
                    </button>
                  </>
                )}
              </div>
              <div className="mt-8 flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-serif italic mb-2 group-hover:text-gold transition-colors">{video.title}</h4>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">{video.subtitle}</p>
                </div>
                <div className="w-12 h-[1px] bg-gold mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaVault;
