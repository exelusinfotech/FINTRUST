import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Check } from 'lucide-react';
import { Section } from '../components/Layout';
import { SERVICES, STATS, TESTIMONIALS } from '../constants';

export const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-screen min-h-[600px] flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/48/1920/1080" // Corporate/Architecture feel
            alt="Corporate Office" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-corporate-900/80 mix-blend-multiply"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <div className="max-w-3xl">
            <span className="block text-corporate-accent font-bold tracking-widest uppercase mb-4 text-sm md:text-base animate-fade-in-up">
              Excellence in Financial Stewardship
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Trusted Chartered Accountants for <span className="text-slate-300">Smart Decisions.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              Delivering precision, integrity, and strategic insight to businesses and high-net-worth individuals for over two decades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link 
                to="/contact" 
                className="bg-corporate-accent text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-yellow-600 transition-colors flex items-center justify-center gap-2"
              >
                Request Consultation <ArrowRight size={20} />
              </Link>
              <Link 
                to="/services" 
                className="border-2 border-white text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-white hover:text-corporate-900 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Services Preview */}
      <Section className="bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-corporate-900 mb-4">Our Core Expertise</h2>
          <div className="w-24 h-1 bg-corporate-accent mx-auto mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">Comprehensive financial solutions designed to minimize risk and maximize growth.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.slice(0, 6).map((service) => (
            <div key={service.id} className="bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-t-2 border-transparent hover:border-corporate-accent group">
              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-corporate-900 transition-colors">
                <service.icon className="text-corporate-900 group-hover:text-corporate-accent w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.shortDescription}</p>
              <Link to="/services" className="text-corporate-accent font-semibold flex items-center text-sm uppercase tracking-wide group-hover:underline">
                Learn More <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Why Choose Us & Stats */}
      <Section className="bg-corporate-900 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Why Industry Leaders Trust Us</h2>
            <p className="text-slate-300 mb-8 leading-relaxed text-lg">
              In a complex financial landscape, we provide clarity. Our firm combines the technical rigor of large institutions with the personalized attention of a boutique practice.
            </p>
            <ul className="space-y-4 mb-8">
              {["Member of the Institute of Chartered Accountants", "ISO 9001:2015 Certified Processes", "Dedicated Partner for Every Client"].map((item, i) => (
                <li key={i} className="flex items-center text-slate-200">
                  <span className="w-6 h-6 bg-corporate-accent rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <Check size={14} className="text-white" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {STATS.map((stat, idx) => (
              <div key={idx} className="bg-white/5 p-8 border border-white/10 text-center hover:bg-white/10 transition-colors">
                <stat.icon className="w-10 h-10 text-corporate-accent mx-auto mb-4" />
                <div className="text-4xl font-serif font-bold mb-2">{stat.value}</div>
                <div className="text-sm uppercase tracking-widest text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-corporate-900">Client Testimonials</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-slate-50 p-8 relative italic text-slate-700">
              <div className="text-5xl text-corporate-accent/20 absolute top-4 left-4 font-serif">"</div>
              <p className="mb-6 relative z-10 text-lg leading-relaxed">{t.text}</p>
              <div>
                <strong className="block text-corporate-900 not-italic">{t.clientName}</strong>
                <span className="text-sm text-slate-500 not-italic">{t.company}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};