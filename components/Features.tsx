import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-surface">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {FEATURES.map((feature) => (
              <div key={feature.id} className="bg-surfaceVariant p-6 rounded-3xl hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center mb-4 shadow-md rotate-3 hover:rotate-0 transition-transform">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-display text-xl text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-secondary font-medium uppercase tracking-wider text-sm">Experience</span>
            <h2 className="font-display text-4xl md:text-6xl text-primary mt-2 mb-6">
              Crafted for Your Lifestyle
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We believe a cafe should be more than a place to grab a drink. It's a sanctuary for productivity, connection, and relaxation. From our locally roasted beans to our acoustically treated corners, every detail is intentional.
            </p>
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 w-full shadow-lg rotate-1 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/id/447/800/600" 
                alt="Cafe Lifestyle" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;