import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import { FIRM_DETAILS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-corporate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div>
            <span className="font-serif text-2xl font-bold text-white tracking-wider block mb-6">
              FIN<span className="text-corporate-accent">TRUST</span>
            </span>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Committed to excellence in financial reporting, tax planning, and strategic advisory. We help businesses grow with integrity and precision.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><NavLink to="/about" className="hover:text-corporate-accent transition-colors">About Firm</NavLink></li>
              <li><NavLink to="/services" className="hover:text-corporate-accent transition-colors">Our Services</NavLink></li>
              <li><NavLink to="/team" className="hover:text-corporate-accent transition-colors">Leadership</NavLink></li>
              <li><NavLink to="/blog" className="hover:text-corporate-accent transition-colors">Insights & News</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-corporate-accent transition-colors">Contact Us</NavLink></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li className="hover:text-corporate-accent cursor-pointer transition-colors">Audit & Assurance</li>
              <li className="hover:text-corporate-accent cursor-pointer transition-colors">Taxation</li>
              <li className="hover:text-corporate-accent cursor-pointer transition-colors">Business Advisory</li>
              <li className="hover:text-corporate-accent cursor-pointer transition-colors">Risk Management</li>
              <li className="hover:text-corporate-accent cursor-pointer transition-colors">Outsourced CFO</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="mr-3 text-corporate-accent flex-shrink-0" size={20} />
                <span>{FIRM_DETAILS.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 text-corporate-accent flex-shrink-0" size={20} />
                <span>{FIRM_DETAILS.phone}</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 text-corporate-accent flex-shrink-0" size={20} />
                <span>{FIRM_DETAILS.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {FIRM_DETAILS.name}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};