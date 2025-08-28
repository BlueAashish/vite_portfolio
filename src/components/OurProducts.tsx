import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

// Alag-alag product ke images import karo
import flowMeterImg from '../assets/Electromagnetic flowmeter/1.png';
import ultrasonicImg from '../assets/Ultrasonic flow meter/Screenshot 2025-08-01 133110.png';
import telemetryImg from '../assets/Telemetry system/t4.png';
import piezometerImg from '../assets/Piezometer Sensor/IMG_9538.jpg';

const products = [
  {
    name: "Telemetry System",
    description: "Remote monitoring and control solutions.",
    image: telemetryImg,
  },
  {
    name: "Piezometer Sensor",
    description: "Automated logging for industrial metrics.",
    image: piezometerImg,
  },
  {
    name: "Electromagnetic Flow Meter",
    description: "Accurate and reliable for conductive liquids.",
    image: flowMeterImg,
  },
  {
    name: "Ultrasonic Flow Meter",
    description: "Non-invasive and highly efficient.",
    image: ultrasonicImg,
  },
  
];

const ProductsSection = () => {
  return (
    <section className="py-20 bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-[hsl(var(--primary))]">
          Our Products
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          Explore our high-precision flow meters and telemetry systems built for industrial excellence.
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="bg-[hsl(var(--card))] rounded-2xl shadow-[var(--shadow-card)] border border-[hsl(var(--border))] overflow-hidden hover:shadow-[var(--shadow-glow)] transition-transform duration-300 hover:scale-105"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-contain"
              />
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-semibold text-[hsl(var(--primary))]">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16">
          <Link to="/products">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[hsl(var(--primary))] via-[hsl(var(--secondary))] to-[hsl(var(--primary-glow))] text-white font-semibold px-8 py-4 rounded-xl shadow-[var(--shadow-glow)] hover:scale-105 transition-transform"
            >
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
