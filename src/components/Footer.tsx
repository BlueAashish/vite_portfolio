import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import bluetrackLogo from "@/assets/0blue.png";

const Footer = () => {
  const menuLinks = [
    { title: "Shop", href: "/shop" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
    { title: "Service", href: "/services" },
    // { title: 'Quick Links', href: '/quick-links' },
    // { title: 'Electromagnetic Flow Meter', href: '/products/electromagnetic-flow-meter' },
    // { title: 'Apply at Bluetrack Technologies Pvt. Ltd.', href: '/careers' }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", color: "hover:text-blue-500" },
    { icon: Twitter, href: "#", color: "hover:text-blue-400" },
    { icon: Linkedin, href: "#", color: "hover:text-blue-600" },
    { icon: Instagram, href: "#", color: "hover:text-pink-500" },
    { icon: Youtube, href: "#", color: "hover:text-red-500" },
  ];

  return (
    <>
      {/* Main Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Logo and Description */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <img
                  src={bluetrackLogo}
                  alt="BlueTrack"
                  className="h-12 w-12 bg-white rounded-sm p-1"
                />
                <span className="text-2xl font-bold">BlueTrack</span>
              </div>

              <p className="text-primary-foreground/80 leading-relaxed">
                Leading Manufacturer and supplier of Electromagnetic Flow Meter,
                Telemetry System and Flowmeter with DWLR etc.
              </p>

              {/* Partner Badges */}
              <div className="flex items-center space-x-4">
                <div className="bg-white/10 rounded-lg p-3 flex items-center space-x-2">
                  <span className="text-sm font-medium">TradeIndia</span>
                </div>
                <div className="bg-white/10 rounded-lg p-3 flex items-center space-x-2">
                  <span className="text-sm font-medium">IndiaMART</span>
                </div>
              </div>
            </div>

            {/* Our Menu */}
            <div>
              <h3 className="text-xl font-bold mb-6">Our Menu</h3>
              <ul className="space-y-3">
                {menuLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 hover:underline"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-6">Contact Info</h3>
              <div className="space-y-4 text-primary-foreground/80">
                <p>GST: 08ERCPB2547C2Z8</p>
                <div>
                  <p>

                  Contacts:{" "}
                  </p>
                  <a
                    href="tel:9602578014"
                    className="inline-flex items-center gap-2"
                  >
                    <Phone size={18} />
                    9602578014   /
                  </a>
                  <a
                    href="https://wa.me/919602578014"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 ml-2"
                  >
                    <MessageCircle size={18} />
                      9602578014
                  </a>  
                </div>{" "}
                <div>
                  <p className="font-medium text-primary-foreground">Address:</p>
                  <p>BlueTrack Technologies</p>
                  <p>Shastri Nagar Jaipur Rajasthan 302012</p>
                </div>
                {/* <div>
                  <p className="font-medium text-primary-foreground">
                    Factory:
                  </p>
                  <p>Khasra No. 76/1, F1CT</p>
                  <p>Village: Garab Brahmana Tehsil:</p>
                  <p>Sanganer, Jaipur - 302029</p>
                </div> */}
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-12 pt-8 border-t border-primary-foreground/20">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div>
                <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className={`bg-white/10 p-3 rounded-full transition-all duration-300 hover:bg-white/20 hover:scale-110 ${social.color}`}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <p className="text-primary-foreground/60">
                  Copyright © 2025 BlueTrack Technologies
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-16 h-16 shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse"
          onClick={() => window.open("https://wa.me/9602578014", "_blank")}
        >
          <MessageCircle className="h-8 w-8" />
        </Button>
      </div>
    </>
  );
};

export default Footer;

