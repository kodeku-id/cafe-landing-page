import React from 'react';
import { CAFE_INFO } from '../constants';
import Button from './Button';
import { Navigation, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="location" className="bg-primary text-primaryContainer rounded-t-4xl overflow-hidden mt-12">
      <div className="container mx-auto px-4 md:px-8 py-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Info Side */}
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-8">
              Visit Us Today
            </h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-full">
                  <Navigation className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Location</h4>
                  <p className="text-primaryContainer/80">{CAFE_INFO.address}</p>
                  <p className="text-sm mt-1 text-primaryContainer/60">5 mins from Main Toll Exit, next to Grand Tower.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-full">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Hours</h4>
                  <p className="text-primaryContainer/80">{CAFE_INFO.hours}</p>
                </div>
              </div>
            </div>

            <Button 
              variant="tonal" 
              className="self-start w-full sm:w-auto"
              onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CAFE_INFO.address)}`, '_blank')}
            >
              Start Navigation
            </Button>
          </div>

          {/* Map Side */}
          <div className="bg-surface rounded-3xl overflow-hidden shadow-2xl h-80 lg:h-96 relative border-4 border-white/10">
            <iframe
              src={CAFE_INFO.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Cafe Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-display font-bold text-white">Lumina.</div>
          <p className="text-sm text-primaryContainer/50">© {new Date().getFullYear()} Lumina Coffee Collective. All rights reserved.</p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, idx) => (
              <a key={idx} href="#" className="p-2 rounded-full hover:bg-white/10 text-white transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;