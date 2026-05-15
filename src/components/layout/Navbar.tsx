import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV_LINKS, CONTACT_INFO } from '../../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-brand-100 py-3' : 'bg-white/5 backdrop-blur-md py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex flex-col group">
            <span className={`text-xl md:text-2xl font-display font-black tracking-tighter transition-colors ${scrolled ? 'text-brand-950' : 'text-brand-950'}`}>
              MINSI<span className="text-brand-500">.</span>
            </span>
            <span className={`text-[9px] uppercase tracking-[0.3em] font-bold transition-colors ${scrolled ? 'text-brand-600' : 'text-brand-400'}`}>
              IMMOBILIER
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-all rounded-full hover:bg-brand-500/10 ${
                  location.pathname === link.path 
                    ? 'text-brand-500' 
                    : scrolled ? 'text-brand-950' : 'text-brand-950 md:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="ml-6 flex items-center gap-3">
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                className="bg-brand-600 text-white px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-brand-700 transition-all shadow-xl hover:shadow-brand-200/50 flex items-center gap-2 active:scale-95"
              >
                <Phone className="w-3 h-3" />
                Contact
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ${scrolled ? 'text-brand-950' : 'text-brand-950'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-brand-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-6 py-5 text-xs font-black uppercase tracking-widest rounded-2xl transition-colors ${
                    location.pathname === link.path
                      ? 'bg-brand-600 text-white shadow-xl shadow-brand-200'
                      : 'text-brand-950 hover:bg-brand-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 grid grid-cols-2 gap-4">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                  className="flex flex-col items-center justify-center p-4 bg-brand-50 rounded-2xl text-brand-700 font-bold text-center gap-2"
                >
                  <Phone className="w-6 h-6" />
                  <span className="text-xs">Appeler</span>
                </a>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\+/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-4 bg-green-50 rounded-2xl text-green-700 font-bold text-center gap-2"
                >
                  <MessageSquare className="w-6 h-6" />
                  <span className="text-xs">WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
