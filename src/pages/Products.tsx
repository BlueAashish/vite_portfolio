import { Search, Filter, Star } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import emf1 from '@/assets/Electromagnetic flowmeter/1.png';
import ultrasonic1 from '@/assets/Ultrasonic flow meter/Screenshot 2025-08-01 133110.png';
import piezo1 from '@/assets/Piezometer Sensor/IMG_9538.jpg';
import telemetry1 from '@/assets/Telemetry system/t4.png';
import dwlr1 from '@/assets/DWLR/100.webp';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'flow-meters', label: 'Flow Meters' },
    { value: 'controllers', label: 'Controllers' },
    { value: 'telemetry', label: 'Telemetry Systems' },
    { value: 'piezometers', label: 'Piezometers' },
    { value: 'dwlr', label: 'DWLR' },
  ];

  const products = [
  {
    id: 1,
    name: 'Electromagnetic Flow Meter',
    category: 'flow-meters',
    price: 'Contact for Price',
    rating: 4.8,
    reviews: 245,
    image: emf1,
    description: 'Reliable electromagnetic flow meter for accurate liquid measurement in pipelines.',
    features: ['±0.2% Accuracy', 'Digital Display', 'IP67 Rating', '4-20mA Output'],
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Ultrasonic Flow Meter',
    category: 'flow-meters',
    price: 'Contact for Price',
    rating: 4.7,
    reviews: 189,
    image: ultrasonic1,
    description: 'Portable ultrasonic flow meter with clamp-on sensors for non-intrusive monitoring.',
    features: ['Non-Invasive', 'Portable Design', 'Battery Operated', 'Data Logger'],
    badge: 'New'
  },
  {
    id: 3,
    name: 'Piezometer Sensor',
    category: 'piezometers',
    price: 'Contact for Price',
    rating: 4.6,
    reviews: 156,
    image: piezo1,
    description: 'Digital piezometer sensor for accurate groundwater and pressure monitoring.',
    features: ['Mechanical Design', 'High Accuracy', 'Low Maintenance', 'Pulse Output'],
    badge: null
  },
  {
    id: 4,
    name: 'Telemetry System',
    category: 'telemetry',
    price: 'Contact for Price',
    rating: 4.5,
    reviews: 134,
    image: telemetry1,
    description: 'Wireless telemetry unit for remote water data collection and cloud monitoring.',
    features: ['Wireless Communication', 'Cloud Storage', 'Real-time Alerts', 'Solar Powered'],
    badge: null
  },
  {
    id: 6,
    name: 'DWLR',
    category: 'dwlr',
    price: 'Contact for Price',
    rating: 4.4,
    reviews: 98,
    image: dwlr1,
    description: 'Digital water level recorder for continuous monitoring of groundwater levels.',
    features: ['Complete Kit', 'Universal Compatibility', 'Weather Resistant', 'Easy Installation'],
    badge: null
  }
];


  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getBadgeVariant = (badge: string | null) => {
    switch (badge) {
      case 'Best Seller': return 'default';
      case 'New': return 'secondary';
      case 'Featured': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className=" text-white ">Products</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Discover our comprehensive range of flow measurement and industrial automation solutions.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="text-sm text-muted-foreground">
              {filteredProducts.length} products found
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-glow transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.badge && (
                    <Badge 
                      className="absolute top-4 left-4"
                      variant={getBadgeVariant(product.badge)}
                    >
                      {product.badge}
                    </Badge>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {product.features.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{product.features.length - 2} more
                      </Badge>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>

                  {/* Price and CTA */}
                  {/* <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{product.price}</span>
                    <Button size="sm" className="hover:scale-105 transition-transform">
                      View Details
                    </Button>
                  </div> */}
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-2xl font-bold text-muted-foreground mb-4">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Need Custom Solutions?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our engineering team can develop custom flow measurement solutions tailored to your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Request Quote
            </Button>
            <Button variant="outline" size="lg" className="border-white text-primary hover:bg-white hover:text-primary">
              Speak with Engineer
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;