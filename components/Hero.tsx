import React from 'react';
import Button from './Button';
import { MapPin, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden rounded-b-5xl md:rounded-b-[4rem]">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/43/1920/1080" 
          alt="Coffee Shop Atmosphere" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center text-white mt-16">
        <span className="inline-block py-1 px-4 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-medium mb-6 animate-fade-in-up">
          Welcome to Your Third Space
        </span>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 tracking-tight drop-shadow-sm">
          Productivity Meets <br />
          <span className="italic font-serif text-primaryContainer">Serenity.</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto mb-10 font-light">
          Premium single-origin coffee, high-speed WiFi, and sound-dampened corners. 
          Get 15% off your first visit today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="filled" 
            className="w-full sm:w-auto min-w-[160px] bg-primaryContainer text-onPrimaryContainer hover:bg-white"
            onClick={() => window.location.href = '#location'}
            icon={<MapPin size={18} />}
          >
            Navigate Here
          </Button>
          <Button 
            variant="outlined" 
            className="w-full sm:w-auto min-w-[160px] border-white text-white hover:bg-white/10 hover:border-white"
            onClick={() => window.open('https://gofood.co.id', '_blank')}
            icon={<ArrowRight size={18} />}
          >
            Order Delivery
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;