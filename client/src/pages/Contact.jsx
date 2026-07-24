import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, MessageCircle, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Get in Touch
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Contact Ezhil Salon & Academy
        </h1>
        <p className="text-gray-600 text-base">
          Have a question about bridal appointments, hair botox, or beauty academy admissions? Reach out to us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Column: Business Details */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-luxury border border-beige-200 space-y-6">
            <h2 className="font-heading text-2xl font-bold text-luxury-dark">Salon Information</h2>
            
            <div className="space-y-4 text-sm text-gray-700">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-luxury-dark block">Salon & Academy Location</span>
                  <span>127, 2 Thirukazhukundram Road, Opp. TRM Mahal, Mahabalipuram, Tamil Nadu – 603104</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-luxury-dark block">Direct Phone Line / WhatsApp</span>
                  <a href="tel:+919345861852" className="hover:text-gold-700 font-semibold">+91 93458 61852</a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-luxury-dark block">Working Hours</span>
                  <span>Open Everyday: Monday – Sunday (10:00 AM – 9:00 PM)</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-luxury-dark block">Email Address</span>
                  <span>contact@ezhilsalon.com</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-beige-200">
              <a
                href="https://wa.me/919345861852"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3.5 rounded-full flex items-center justify-center space-x-2 shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Directly on WhatsApp (+91 93458 61852)</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Maps */}
          <div className="rounded-3xl overflow-hidden shadow-luxury border border-beige-200 h-64">
            <iframe
              title="Ezhil Salon Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3893.6844976722896!2d80.1878345!3d12.6208115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53075c35b5a769%3A0x6b4478148b1d9c0!2sMahabalipuram%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Right Column: Contact Inquiry Form */}
        <div className="bg-white p-8 rounded-3xl shadow-luxury border border-beige-200 space-y-6">
          <h2 className="font-heading text-2xl font-bold text-luxury-dark">Send Us a Direct Message</h2>

          {submitted ? (
            <div className="text-center py-12 space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="font-heading text-2xl font-bold text-luxury-dark">Message Sent!</h3>
              <p className="text-xs text-gray-600">Our receptionist will get back to you shortly via phone/email.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Sowmiya R."
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 93458 61852"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="customer@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Inquiry Details</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ask about bridal package customization, academy batch start dates..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl p-3 text-sm focus:outline-none focus:border-gold-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full gold-gradient-bg text-white font-semibold text-xs py-3.5 rounded-full shadow-luxury hover:opacity-95 transition-opacity flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
