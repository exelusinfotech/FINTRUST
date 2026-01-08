import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

interface ContactFormProps {
  preSelectedService?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ preSelectedService }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: preSelectedService || '',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate API call / Email sending
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would integrate EmailJS or your backend API
      // console.log("Sending email to admin with data:", formData);
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="bg-white p-8 md:p-10 shadow-2xl rounded-sm border-t-4 border-corporate-900">
      <h3 className="text-2xl font-serif font-bold text-corporate-900 mb-6">Request Consultation</h3>
      
      {status === 'success' ? (
        <div className="flex flex-col items-center justify-center py-10 text-center animate-fade-in">
          <CheckCircle className="text-green-600 w-16 h-16 mb-4" />
          <h4 className="text-xl font-bold text-slate-800 mb-2">Request Received</h4>
          <p className="text-slate-600">Thank you for contacting us. A senior consultant will reply to your email shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Full Name</label>
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-300 focus:border-corporate-900 focus:ring-1 focus:ring-corporate-900 outline-none transition-colors bg-slate-50"
              placeholder="John Doe"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Email Address</label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 focus:border-corporate-900 focus:ring-1 focus:ring-corporate-900 outline-none transition-colors bg-slate-50"
                placeholder="john@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Phone Number</label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 focus:border-corporate-900 focus:ring-1 focus:ring-corporate-900 outline-none transition-colors bg-slate-50"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Service Interested In</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-300 focus:border-corporate-900 focus:ring-1 focus:ring-corporate-900 outline-none transition-colors bg-slate-50"
            >
              <option value="" disabled>Select a Service</option>
              {SERVICES.map(s => (
                <option key={s.id} value={s.title}>{s.title}</option>
              ))}
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 uppercase tracking-wide">Message</label>
            <textarea
              required
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-300 focus:border-corporate-900 focus:ring-1 focus:ring-corporate-900 outline-none transition-colors bg-slate-50"
              placeholder="Briefly describe your requirements..."
            ></textarea>
          </div>

          {status === 'error' && (
            <div className="flex items-center text-red-600 text-sm bg-red-50 p-3 rounded">
              <AlertCircle size={16} className="mr-2" />
              Failed to send message. Please try again or call us directly.
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className={`w-full bg-corporate-900 text-white font-bold py-4 px-6 uppercase tracking-widest hover:bg-corporate-800 transition-all flex justify-center items-center ${status === 'submitting' ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {status === 'submitting' ? 'Sending...' : 'Submit Request'}
            {!status && <Send size={18} className="ml-2" />}
          </button>
        </form>
      )}
    </div>
  );
};