import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { HiOutlineSparkles } from 'react-icons/hi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Resources', href: '#resources' },
    { name: 'Tracks', href: '#tracks' },
    { name: 'Lectures', href: '#lectures' },
    { name: 'Events', href: '#events' },
    { name: 'Community', href: '#community' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'glass shadow-glass'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-accent-gradient flex items-center justify-center shadow-glow transition-shadow duration-300 group-hover:shadow-glow-lg">
            <HiOutlineSparkles className="text-white text-lg" />
          </div>
          <span className="font-heading text-xl font-bold text-surface-100 tracking-tight">
            PREPCO
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative px-4 py-2 text-sm font-medium text-surface-400 hover:text-surface-100 transition-colors duration-300 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent-gradient rounded-full transition-all duration-300 group-hover:w-3/4" />
            </a>
          ))}
          <a
            href="#events"
            className="ml-3 btn-glow text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
          >
            <span className="relative z-10">Join Now</span>
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2.5 rounded-xl text-surface-300 hover:text-surface-100 hover:bg-surface-700/50 transition-all duration-300"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden glass"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="px-4 py-3 text-surface-300 hover:text-surface-100 hover:bg-surface-700/40 rounded-xl font-medium transition-all duration-300"
                  onClick={toggleMenu}
                >
                  {item.name}
                </motion.a>
              ))}
              <a
                href="#events"
                className="mt-2 btn-glow text-white text-center font-semibold px-5 py-3 rounded-xl"
                onClick={toggleMenu}
              >
                <span className="relative z-10">Join Now</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;