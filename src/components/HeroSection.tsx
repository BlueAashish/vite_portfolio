import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import EflowMeter from '@/assets/H1.png';
import UflowMeter from '@/assets/H2.png';
import Telemetry from '@/assets/H3.png';


const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      title: "ULTRASONIC",
      highlight: "FLOW METER",
      desc: "Non-invasive, highly precise ultrasonic flow metering solutions for modern industries.",
      image: UflowMeter,
      cta1: "Explore",
      cta2: "Technical Specs"
    },
    {
      title: "ELECTROMAGNETIC",
      highlight: "FLOW METER",
      desc: "Reliable, accurate, and maintenance-free flow measurement, unaffected by pressure, temperature, or viscosity.",
      image: EflowMeter,
      cta1: "See More",
      cta2: "Learn More"
    },
    {
      title: "TELEMETRY",
      highlight: "SYSTEM",
      desc: "Smart real-time monitoring systems for automation, analytics, and industrial insight.",
      image: Telemetry,
      cta1: "Discover",
      cta2: "View Demo"
    }
  ];

  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(autoSlide);
  }, [slides.length]);

  const goTo = (index: number) => setCurrent(index);

  return (
    <section
      className="relative overflow-hidden py-10 lg:py-10 bg-gradient-to-br from-[#0a1a3f] via-[#164dff] to-[#00eaff]"
    >
      {/* Animated floating shapes */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute w-60 h-60 bg-blue-400 opacity-20 blur-3xl rounded-full top-10 left-20 animate-float"></div>
        <div className="absolute w-40 h-40 bg-cyan-300 opacity-25 blur-2xl rounded-full bottom-14 right-10 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden relative">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((item, idx) => (
              <div key={idx} className="min-w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
                {/* Text Section */}
                <div className="space-y-6 text-white">
                  <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
                    {item.title}
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-white text-5xl md:text-6xl drop-shadow-xl animate-pulse">
                      {item.highlight}
                    </span>
                  </h2>
                  <p className="text-lg md:text-xl text-white/80 font-medium max-w-xl">
                    {item.desc}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      size="lg"
                      className="bg-gradient-to-br from-blue-500 via-cyan-400 to-cyan-200 text-white px-8 py-6 rounded-xl text-lg font-bold shadow-lg hover:scale-105 transition-transform"
                    >
                      {item.cta1}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border border-white/30 text-white bg-white/10 hover:bg-white/20 px-8 py-6 rounded-xl text-lg font-semibold hover:scale-105 transition-transform"
                    >
                      {item.cta2}
                    </Button>
                  </div>
                </div>

                {/* Image Section */}
                <div className="relative flex justify-center items-center">
                  <div className="absolute w-96 h-96 rounded-full bg-cyan-400/30 blur-3xl animate-ping"></div>
                  <div className="hidden md:block md:h-96 md:w-[70%]">
                    <img
                      src={item.image}
                      alt={`${item.title} ${item.highlight}`}
                      className="relative z-10 max-w-lg w-full drop-shadow-2xl hover:scale-105 transition-transform duration-500 h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className=" md:mt-12 flex justify-center space-x-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2 h-2 p-0 rounded-full transition-all duration-300 ${i === current ? "bg-cyan-400 scale-125" : "bg-white/30 hover:bg-cyan-200"}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

