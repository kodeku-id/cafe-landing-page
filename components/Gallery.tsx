import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="vibe" className="py-24 bg-surface">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-primary mb-4">
            More Than Just Coffee
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            It's your third space. Designed with soft acoustics, ergonomic seating, and abundant natural light to fuel your creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, index) => (
            <div 
              key={img.id} 
              className={`group relative overflow-hidden rounded-3xl shadow-lg transition-transform hover:-translate-y-2 duration-300 ${
                index === 1 ? 'md:-mt-12 md:mb-12' : ''
              }`}
            >
              <div className="aspect-[4/5] w-full">
                <img 
                  src={img.url} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium text-lg">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;