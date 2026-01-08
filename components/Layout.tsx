import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<LayoutProps> = ({ children, className = "" }) => {
  return (
    <section className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export const PageHeader: React.FC<{ title: string; subtitle?: string; image?: string }> = ({ title, subtitle, image }) => {
  return (
    <div className="relative bg-corporate-900 text-white py-20 px-4 sm:px-6 lg:px-8">
      {image && (
        <div className="absolute inset-0 z-0 opacity-20">
             <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-wide mb-4">{title}</h1>
        {subtitle && <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </div>
  );
};