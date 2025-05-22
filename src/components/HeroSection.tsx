
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "LAUNCHING AT MIDNIGHT",
      subtitle: "ONLY FOR OUR MEMBERS",
      cta: "Join Now",
      bgColor: "bg-threadverse-dark",
      textColor: "text-white",
      image: "/public/placeholder.svg"
    },
    {
      title: "NEW SUMMER COLLECTION",
      subtitle: "Vibrant Colors, Fresh Styles",
      cta: "Shop Now",
      bgColor: "bg-threadverse-pink bg-opacity-20",
      textColor: "text-threadverse-dark",
      image: "/public/placeholder.svg"
    },
    {
      title: "COLLEGE ESSENTIALS",
      subtitle: "Perfect for Campus Life",
      cta: "Get the Look",
      bgColor: "bg-threadverse-purple bg-opacity-15",
      textColor: "text-threadverse-purple",
      image: "/public/placeholder.svg"
    }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [slides.length]);
  
  return (
    <section className="relative w-full h-[80vh] md:h-[70vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-700 flex items-center ${
            index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
          } ${slide.bgColor}`}
        >
          <div className="container grid md:grid-cols-2 gap-8 items-center">
            <div className={`space-y-6 ${slide.textColor}`}>
              <h1 className="text-3xl md:text-5xl font-bold tracking-wider leading-tight">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl">{slide.subtitle}</p>
              <Button 
                className={`mt-4 py-6 px-8 rounded-md ${
                  slide.bgColor.includes('dark') ? 'bg-threadverse-purple' : 'bg-threadverse-dark'
                } hover:bg-opacity-90`}
              >
                {slide.cta} <ArrowRight className="ml-2" size={16} />
              </Button>
            </div>
            <div className="hidden md:flex justify-center animate-float">
              <img 
                src={slide.image} 
                alt="Hero product" 
                className="max-h-96 object-contain"
              />
            </div>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentSlide ? "bg-threadverse-purple" : "bg-gray-300"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
