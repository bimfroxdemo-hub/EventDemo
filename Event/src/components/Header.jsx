import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Packages', href: '/packages' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Blog', href: '/blog' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-gold-200/20">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2 group">
            <Calendar className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
            <span className="text-2xl lg:text-3xl font-playfair font-bold bg-gradient-to-r from-primary to-gold-600 bg-clip-text text-transparent">
              Elegant Events
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `relative font-inter font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-primary'
                      : 'text-foreground hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-gold-600 rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <NavLink
              to="/contact"
              className="inline-block bg-yellow-500 hover:from-gold-600 hover:to-primary text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-gold-500/25 transition-all duration-300"
            >
              Get Quote
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gold-200/20">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg font-inter font-medium transition-colors duration-300 ${
                      isActive
                        ? 'text-primary bg-gold-50'
                        : 'text-foreground hover:text-primary hover:bg-gold-50/50'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="px-4 pt-2">
                <NavLink
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center bg-gradient-to-r from-primary to-gold-600 hover:from-gold-600 hover:to-primary text-white font-semibold px-6 py-2 rounded-lg shadow-lg transition-all duration-300"
                >
                  Get Quote
                </NavLink>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
