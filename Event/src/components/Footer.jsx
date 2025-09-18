import { NavLink } from 'react-router-dom';
import { Calendar, Instagram, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Packages', href: '/packages' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Blog', href: '/blog' },
  ];

  const services = [
    'Wedding Planning',
    'Corporate Events',
    'Birthday Celebrations',
    'Concerts & Shows',
    'Exhibitions',
    'Destination Events',
  ];

  return (
    <footer className="bg-gray-950 text-secondary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <NavLink to="/" className="flex items-center space-x-2 mb-6">
              <Calendar className="h-8 w-8 text-primary" />
              <span className="text-2xl font-playfair font-bold text-primary">
                Elegant Events
              </span>
            </NavLink>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transform your special moments into unforgettable experiences with our luxury event management services.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <span>123 Event Street, Luxury District, City 12345</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <span>hello@elegantevents.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-playfair font-semibold text-primary mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.href}
                    className="text-gray-300 hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-playfair font-semibold text-primary mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-300 hover:text-primary transition-colors duration-300 cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-playfair font-semibold text-primary mb-6">Stay Updated</h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for event tips and exclusive offers.
            </p>
            <div className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="button"
                className="w-full bg-gradient-to-r from-primary to-gold-600 hover:from-gold-600 hover:to-primary text-white font-semibold px-4 py-2 rounded-lg shadow-lg transition-all duration-300"
              >
                Subscribe
              </button>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h4 className="text-primary font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="p-2 bg-white/10 rounded-lg text-gray-300 hover:text-primary hover:bg-primary/20 transition-all duration-300"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/10 rounded-lg text-gray-300 hover:text-primary hover:bg-primary/20 transition-all duration-300"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/10 rounded-lg text-gray-300 hover:text-primary hover:bg-primary/20 transition-all duration-300"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-center md:text-left">
              © 2025 Elegant Events Management Company. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <NavLink to="/privacy" className="text-gray-400 hover:text-primary transition-colors">
                Privacy Policy
              </NavLink>
              <NavLink to="/terms" className="text-gray-400 hover:text-primary transition-colors">
                Terms of Service
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
