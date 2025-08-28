import { Award, Beaker, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Award,
      title: "Best Industry Leaders",
      description: "Trusted by leading industries worldwide. Excellence in flow measurement solutions with over 2 decades of expertise."
    },
    {
      icon: Beaker,
      title: "Advanced R&D LABS",
      description: "BlueTrack Technologies has a separate division for the R&D Team. They have a core purpose to give the best services solutions to the Industries."
    },
    {
      icon: Package,
      title: "One Stop Solution for All Industrial Needs",
      description: "BlueTrack Technologies provides all kinds of Industrial and services. Machine or Industrial Automation."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            WHY DO BRANDS LOVE TO{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              WORK WITH US?
            </span>
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-glow transition-all duration-500 hover:scale-105 bg-card border-border/50 hover:border-primary/50"
            >
              <CardContent className="p-8 text-center space-y-6">
                {/* Icon */}
                <div className="relative">
                  <div className="w-20 h-20 mx-auto bg-gradient-primary rounded-full flex items-center justify-center shadow-elegant group-hover:shadow-glow transition-all duration-500">
                    <feature.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;