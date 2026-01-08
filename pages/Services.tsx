import React from 'react';
import { PageHeader, Section } from '../components/Layout';
import { SERVICES } from '../constants';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  return (
    <div>
      <PageHeader 
        title="Our Services" 
        subtitle="Expert solutions tailored to your financial ecosystem."
        image="https://picsum.photos/id/450/1920/600"
      />

      <Section className="bg-slate-50">
        <div className="space-y-16">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              id={service.id}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white shadow-xl rounded-sm overflow-hidden`}
            >
              {/* Icon / Visual Side */}
              <div className="lg:w-1/3 bg-corporate-900 p-12 flex flex-col items-center justify-center text-white text-center">
                <service.icon className="w-20 h-20 text-corporate-accent mb-6" />
                <h3 className="text-2xl font-serif font-bold mb-2">{service.title}</h3>
                <div className="w-12 h-1 bg-corporate-accent my-4"></div>
                <p className="text-slate-300 text-sm uppercase tracking-wider font-semibold">Best Suited For:</p>
                <p className="text-white mt-2">{service.targetAudience}</p>
              </div>

              {/* Content Side */}
              <div className="lg:w-2/3 p-8 md:p-12 flex flex-col justify-center">
                <p className="text-lg text-slate-700 leading-relaxed mb-8">
                  {service.fullDescription}
                </p>
                
                <div className="mb-8">
                  <h4 className="text-corporate-900 font-bold uppercase tracking-wide text-sm mb-4">Key Benefits</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center text-slate-600">
                        <Check className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link 
                    to={`/contact`}
                    state={{ service: service.title }}
                    className="inline-flex items-center text-white bg-corporate-900 px-6 py-3 font-bold uppercase tracking-wider hover:bg-corporate-800 transition-colors"
                  >
                    Request This Service <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Strip */}
      <div className="bg-corporate-accent py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold text-white mb-2">Unsure which service you need?</h3>
            <p className="text-corporate-900 font-medium">Schedule a free 15-minute discovery call with our partners.</p>
          </div>
          <Link 
            to="/contact" 
            className="bg-white text-corporate-900 px-8 py-3 font-bold uppercase tracking-widest hover:bg-corporate-900 hover:text-white transition-colors shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};