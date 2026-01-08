import React from 'react';
import { PageHeader, Section } from '../components/Layout';
import { BLOGS } from '../constants';
import { Calendar, User, ArrowRight } from 'lucide-react';

export const Blog: React.FC = () => {
  return (
    <div>
      <PageHeader 
        title="Insights & News" 
        subtitle="Latest updates on taxation, compliance, and business strategies."
        image="https://picsum.photos/id/60/1920/600"
      />

      <Section className="bg-slate-50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOGS.map((post) => (
            <article key={post.id} className="bg-white shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
              <div className="h-48 overflow-hidden">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-xs text-slate-500 mb-3 space-x-4">
                  <span className="flex items-center"><Calendar size={14} className="mr-1" /> {post.date}</span>
                  <span className="text-corporate-accent font-semibold">{post.category}</span>
                </div>
                <h3 className="text-xl font-bold text-corporate-900 mb-3 leading-tight font-serif">{post.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>
                <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto">
                    <span className="flex items-center text-xs text-slate-500 font-medium">
                        <User size={14} className="mr-1" /> {post.author}
                    </span>
                    <button className="text-corporate-900 font-bold text-sm flex items-center hover:text-corporate-accent transition-colors">
                        Read More <ArrowRight size={16} className="ml-1" />
                    </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
};