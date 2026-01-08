import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { FIRM_DETAILS } from '../constants';

export const Navbar: React.FC = () => {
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

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Team', path: '/team' },
    { name: 'Insights', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink to="/" className="flex items-center gap-2">
              <span className={`font-serif text-2xl font-bold tracking-wider ${scrolled || location.pathname !== '/' ? 'text-corporate-900' : 'text-white'}`}>
                FIN<span className="text-corporate-accent">TRUST</span>
              </span>
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm uppercase tracking-widest font-semibold transition-colors duration-200 hover:text-corporate-accent ${
                    isActive 
                      ? 'text-corporate-accent' 
                      : (scrolled || location.pathname !== '/' ? 'text-slate-700' : 'text-slate-200')
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <a 
              href={`tel:${FIRM_DETAILS.phone}`}
              className="bg-corporate-accent text-white px-4 py-2 rounded-sm text-sm font-bold uppercase tracking-wider hover:bg-yellow-600 transition-colors flex items-center gap-2"
            >
              <Phone size={16} />
              Consult
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled || location.pathname !== '/' ? 'text-slate-900' : 'text-white'} hover:text-corporate-accent focus:outline-none`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out transform ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `block w-full text-center px-3 py-3 rounded-md text-base font-medium ${
                  isActive ? 'text-corporate-accent bg-slate-50' : 'text-slate-700 hover:text-corporate-accent hover:bg-slate-50'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-4 w-full">
            <a 
                href={`tel:${FIRM_DETAILS.phone}`}
                className="block w-full text-center bg-corporate-900 text-white px-4 py-3 rounded-md font-bold uppercase tracking-widest hover:bg-corporate-800"
            >
                Call Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};