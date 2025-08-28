import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const TrustedSection = () => {
  const testimonials = [
    {
      company: "Adani",
      testimonial: "We have used BlueTrack Technologies products, like Electromagnetic Flow Meter and Telemetry System. The product and particularly the reverse sample that they provide are truly appreciated. Great work team.",
      rating: 5,
      author: "Adani Groups"
    },
    {
      company: "Shree Cement",
      testimonial: "In 2023 we have started working with them by using their online Telemetry Systems. The best part is when they previously monitor the whole system whenever it goes offline. We have been getting a very good experience. They provide the greatest, they provide a great service experience.",
      rating: 5,
      author: "Shree Cement"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image and Trust Badge */}
          <div className="relative">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800&h=600&fit=crop"
                alt="Industrial Power Plant"
                className="w-full h-96 object-cover rounded-2xl shadow-elegant"
              />
              
              {/* Trust Badge Overlay */}
              {/* <div className="absolute top-8 right-8 bg-card/95 backdrop-blur-sm rounded-2xl p-6 shadow-glow border border-border/50">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    Trusted by Thousands of Industries
                  </h3>
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="hsl(var(--border))"
                        strokeWidth="2"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="hsl(var(--primary))"
                        strokeWidth="3"
                        strokeDasharray="87, 100"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold text-primary">87%</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    2,394 Ratings<br />
                    Google Reviews
                  </p>
                </div>
              </div> */}
            </div>
          </div>

          {/* Right Side - Testimonials */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Trusted by{' '}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Thousands of Industries
                </span>
              </h2>
            </div>

            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-card border-border/50 shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <h4 className="font-bold text-lg text-card-foreground">{testimonial.company}</h4>
                      <div className="ml-auto flex items-center space-x-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {testimonial.testimonial}
                    </p>
                    <p className="text-sm font-medium text-primary">
                      — {testimonial.author}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedSection;