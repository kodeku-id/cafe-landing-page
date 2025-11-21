import React from 'react';
import { MENU_ITEMS } from '../constants';
import Button from './Button';
import { ExternalLink } from 'lucide-react';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-surfaceVariant rounded-t-5xl">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-secondary font-medium uppercase tracking-wider text-sm">Our Favorites</span>
            <h2 className="font-display text-4xl md:text-5xl text-primary mt-2">
              Signature Brews & Bites
            </h2>
          </div>
          <Button variant="outlined" icon={<ExternalLink size={18} />}>
            Full Menu PDF
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="bg-surface rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full group">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  {item.tag}
                </div>
              </div>
              
              <div className="px-2 flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-2xl text-gray-900">{item.name}</h3>
                  <span className="font-bold text-primary whitespace-nowrap ml-4">{item.price}</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>
              
              <div className="mt-auto px-2 pb-2">
                <button className="w-full py-3 rounded-xl bg-primary/5 text-primary font-medium hover:bg-primary hover:text-white transition-colors">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;