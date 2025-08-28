import { useEffect, useState } from 'react';

const ClientsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Dummy client logos (you can replace with real client logos)
  const clients = [
    { name: 'Adani Group', logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center' },
    { name: 'Tata Steel', logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=100&fit=crop&crop=center' },
    { name: 'Reliance', logo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&h=100&fit=crop&crop=center' },
    { name: 'BHEL', logo: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=200&h=100&fit=crop&crop=center' },
    { name: 'L&T', logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center' },
    { name: 'SAIL', logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=100&fit=crop&crop=center' },
    { name: 'ONGC', logo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&h=100&fit=crop&crop=center' },
    { name: 'IOC', logo: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=200&h=100&fit=crop&crop=center' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(clients.length / 4));
    }, 3000);

    return () => clearInterval(timer);
  }, [clients.length]);

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            OUR <span className="bg-gradient-primary bg-clip-text text-transparent">CLIENTS</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Trusted by leading industries worldwide
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(clients.length / 4) }).map((_, slideIndex) => (
              <div key={slideIndex} className="min-w-full flex justify-center items-center space-x-8">
                {clients.slice(slideIndex * 4, (slideIndex + 1) * 4).map((client, index) => (
                  <div 
                    key={index}
                    className="flex-1 max-w-48 h-24 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 flex items-center justify-center group hover:scale-105"
                  >
                    <div className="relative overflow-hidden rounded-lg">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="w-32 h-16 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(clients.length / 4) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? 'bg-primary scale-125' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSlider;