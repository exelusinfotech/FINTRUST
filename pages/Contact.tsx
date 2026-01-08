import React from 'react';
import { useLocation } from 'react-router-dom';
import { PageHeader, Section } from '../components/Layout';
import { ContactForm } from '../components/ContactForm';
import { FIRM_DETAILS } from '../constants';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  const location = useLocation();
  const state = location.state as { service?: string } | null;

  return (
    <div>
      <PageHeader 
        title="Contact Us" 
        subtitle="Get in touch for expert financial advice."
        image="https://picsum.photos/id/1033/1920/600"
      />

      <Section className="bg-slate-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info Side */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-corporate-900 mb-6">Let's Discuss Your Financial Future</h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Whether you need tax planning, audit assistance, or business advisory, our team is ready to assist you. Fill out the form, and we will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-corporate-900 text-white flex items-center justify-center rounded-sm flex-shrink-0">
                  <MapPin />
                </div>
                <div className="ml-6">
                  <h4 className="text-lg font-bold text-corporate-900 uppercase tracking-wide mb-1">Visit Us</h4>
                  <p className="text-slate-600 max-w-xs">{FIRM_DETAILS.address}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-corporate-900 text-white flex items-center justify-center rounded-sm flex-shrink-0">
                  <Phone />
                </div>
                <div className="ml-6">
                  <h4 className="text-lg font-bold text-corporate-900 uppercase tracking-wide mb-1">Call Us</h4>
                  <p className="text-slate-600">{FIRM_DETAILS.phone}</p>
                  <p className="text-sm text-slate-500">Mon-Fri: 9am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-corporate-900 text-white flex items-center justify-center rounded-sm flex-shrink-0">
                  <Mail />
                </div>
                <div className="ml-6">
                  <h4 className="text-lg font-bold text-corporate-900 uppercase tracking-wide mb-1">Email Us</h4>
                  <p className="text-slate-600">{FIRM_DETAILS.email}</p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-12 w-full h-64 bg-slate-200 border border-slate-300 rounded-sm flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=40.7128,-74.0060&zoom=14&size=600x300&key=YOUR_API_KEY_HERE')] bg-cover bg-center opacity-50 grayscale"></div>
                <span className="relative z-10 bg-white px-4 py-2 rounded shadow-md text-slate-600 font-semibold">Google Map Integration</span>
            </div>
          </div>

          {/* Form Side */}
          <div>
            <ContactForm preSelectedService={state?.service} />
          </div>
        </div>
      </Section>
    </div>
  );
};