import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'About', href: '#whats-openlearn-about' },
    { name: 'Why Join', href: '#why-join-us' },
    { name: 'Get Involved', href: '#how-to-jump-in' },
    { name: 'Activities', href: '#what-we-do' },
    { name: 'Event RSVP', href: '#event-rsvp' },
    { name: 'Connect', href: '#connect' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b-3 border-black">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold">OpenLearn NITJ</a>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden p-2 border-3 border-black hover:bg-primary hover:text-white transition-colors"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <a 
              key={item.name}
              href={item.href}
              className="font-medium hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-b-3 border-black">
          <div className="container mx-auto px-4 py-4 flex flex-col">
            {navItems.map((item) => (
              <a 
                key={item.name}
                href={item.href}
                className="py-2 font-medium hover:text-primary transition-colors"
                onClick={toggleMenu}
              >
                {item.name}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header; 