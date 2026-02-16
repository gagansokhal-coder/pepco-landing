import { FaDiscord, FaGithub, FaYoutube } from 'react-icons/fa';
import { HiOutlineSparkles } from 'react-icons/hi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaDiscord />, href: '#', label: 'Discord' },
    { icon: <FaGithub />, href: '#', label: 'GitHub' },
    { icon: <FaYoutube />, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="relative pt-16 pb-8">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent-gradient flex items-center justify-center">
              <HiOutlineSparkles className="text-white text-sm" />
            </div>
            <span className="font-heading text-lg font-bold text-surface-100">PREPCO</span>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {['About', 'Resources', 'Tracks', 'Lectures', 'Community'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-surface-400 hover:text-brand-400 transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-surface-400 hover:text-surface-100 bg-surface-700/40 hover:bg-brand-500/20 border border-transparent hover:border-brand-500/30 transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-surface-500">
          <p>© {currentYear} PREPCO. Empowering learners with AI.</p>
          <p className="text-surface-600">Developed by Harsh Garg and Deepti Negi</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;