import React from 'react';
import { PageHeader, Section } from '../components/Layout';
import { TEAM } from '../constants';
import { Linkedin, Mail } from 'lucide-react';

export const Team: React.FC = () => {
  return (
    <div>
      <PageHeader 
        title="Our Leadership" 
        subtitle="Experienced professionals dedicated to your financial success."
        image="https://picsum.photos/id/1/1920/600"
      />

      <Section className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TEAM.map((member) => (
            <div key={member.id} className="group bg-white">
              <div className="relative overflow-hidden mb-6 bg-slate-200 aspect-[3/4]">
                <img 
                  src={member.imageUrl} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-0 left-0 w-full bg-corporate-900/90 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center space-x-4">
                  <a href="#" className="text-white hover:text-corporate-accent"><Linkedin /></a>
                  <a href="#" className="text-white hover:text-corporate-accent"><Mail /></a>
                </div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-2xl font-serif font-bold text-corporate-900 mb-1">{member.name}</h3>
                <p className="text-corporate-accent font-bold text-sm uppercase tracking-widest mb-2">{member.role}</p>
                <p className="text-slate-500 text-xs font-semibold mb-4">{member.qualifications}</p>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};