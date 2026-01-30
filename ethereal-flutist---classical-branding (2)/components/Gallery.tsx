
import React from 'react';
import { GALLERY_IMAGES } from '../constants.tsx';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-widest text-xs">Aesthetic</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-2">The Gallery</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div key={img.id} className="relative overflow-hidden group aspect-[4/5]">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <p className="text-white font-serif text-lg italic">{img.title}</p>
                <div className="w-8 h-[1px] bg-gold mt-2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
