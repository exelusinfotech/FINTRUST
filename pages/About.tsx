import React from 'react';
import { PageHeader, Section } from '../components/Layout';
import { Target, Shield, Heart, Lightbulb } from 'lucide-react';
import { FIRM_DETAILS } from '../constants';

export const About: React.FC = () => {
  return (
    <div>
      <PageHeader 
        title="About Our Firm" 
        subtitle="Legacy of Trust, Future of Growth"
        image="https://picsum.photos/id/180/1920/600"
      />

      {/* Introduction */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold text-corporate-900 mb-6">Who We Are</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Established in {FIRM_DETAILS.foundedYear}, {FIRM_DETAILS.name} has emerged as a premier Chartered Accountancy firm offering a wide spectrum of financial and advisory services. We blend traditional values of trust and confidentiality with modern technology and strategic thinking.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our team comprises dedicated professionals who possess the expertise to handle the complex financial challenges of today's global economy. We serve as more than just accountants; we are strategic partners in your success story.
          </p>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-slate-50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 shadow-lg border-l-4 border-corporate-accent">
            <div className="flex items-center mb-6">
              <Target className="w-10 h-10 text-corporate-900 mr-4" />
              <h3 className="text-2xl font-serif font-bold text-corporate-900">Our Mission</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              To provide exceptional financial services that empower our clients to make informed decisions, ensuring compliance and fostering sustainable growth through integrity and expertise.
            </p>
          </div>
          <div className="bg-white p-10 shadow-lg border-l-4 border-corporate-900">
            <div className="flex items-center mb-6">
              <Lightbulb className="w-10 h-10 text-corporate-accent mr-4" />
              <h3 className="text-2xl font-serif font-bold text-corporate-900">Our Vision</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              To be the most trusted financial advisory firm, recognized globally for our commitment to excellence, ethical standards, and client-centric approach.
            </p>
          </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section className="bg-corporate-900 text-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Core Values</h2>
          <div className="w-24 h-1 bg-corporate-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <Shield className="w-16 h-16 text-corporate-accent mx-auto mb-6" />
            <h3 className="text-xl font-bold mb-4">Integrity</h3>
            <p className="text-slate-300">We adhere to the highest ethical standards, ensuring honesty and transparency in all our dealings.</p>
          </div>
          <div className="text-center p-6">
            <Target className="w-16 h-16 text-corporate-accent mx-auto mb-6" />
            <h3 className="text-xl font-bold mb-4">Precision</h3>
            <p className="text-slate-300">Accuracy is non-negotiable. We take pride in our meticulous attention to detail in every audit and report.</p>
          </div>
          <div className="text-center p-6">
            <Heart className="w-16 h-16 text-corporate-accent mx-auto mb-6" />
            <h3 className="text-xl font-bold mb-4">Client Commitment</h3>
            <p className="text-slate-300">Your success is our priority. We are dedicated to providing personalized solutions that meet your unique needs.</p>
          </div>
        </div>
      </Section>
    </div>
  );
};