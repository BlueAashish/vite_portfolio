import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    contactNo: "",
    enquiryType: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Contact <span className="text-white">Us</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Get in touch with our team for product enquiries, support, or
            service-related queries.
          </p>
        </div>
      </section>

      {/* Form + Map Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-32 h-32 bg-accent rounded-full blur-2xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-8">
                Get in Touch
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white"
                />

                <Input
                  id="contactNo"
                  name="contactNo"
                  placeholder="Contact No."
                  type="tel"
                  autoComplete="tel"
                  value={formData.contactNo}
                  onChange={(e) =>
                    setFormData({ ...formData, contactNo: e.target.value })
                  }
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white"
                />

                <Select
                  name="enquiryType"
                  onValueChange={(value) =>
                    setFormData({ ...formData, enquiryType: value })
                  }
                >
                  <SelectTrigger
                    id="enquiryType"
                    className="bg-white/20 border-white/30 text-white"
                  >
                    <SelectValue placeholder="Enquiry for" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electromagnetic-flow-meters">
                      Electromagnetic Flow Meters
                    </SelectItem>
                    <SelectItem value="calibration-services">
                      Calibration Services
                    </SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="installation">Installation</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105"
                >
                  Submit
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>

            {/* Map */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 overflow-hidden">
              <CardContent className="p-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.0123456789!2d77.1234567!3d28.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA3JzI0LjQiTiA3N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[400px] rounded-lg"
                ></iframe>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Full Width Contact Info */}
      <section className="bg-gradient-hero py-16 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Contact Info
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white text-sm sm:text-base">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <span>Contact: 9602578014 (WhatsApp)</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <span>Contact: 9462930103</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-accent" />
                  <span>Mail: bluetrackinfo@gmail.com</span>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="font-semibold">GST:</span>
                  <span>08ERCPB2547C2Z8</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-accent mt-1" />
                  <div>
                    <p>BlueTrack Technologies</p>
                    <p>Shastri Nagar</p>
                    <p>Jaipur - 302016</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
