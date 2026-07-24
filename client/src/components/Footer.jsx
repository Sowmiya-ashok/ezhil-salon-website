import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, MapPin, Phone, Clock, Mail, Instagram, Facebook, Award, Sparkles, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-brown text-beige-100 pt-16 pb-8 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center text-white">
                <Scissors className="w-5 h-5" />
              </div>
              <div>
                <span className="font-heading text-2xl font-bold tracking-tight text-white block">EZHIL</span>
                <span className="text-[10px] tracking-widest uppercase text-gold-400 font-semibold block -mt-1">
                  Women's Salon & Academy
                </span>
              </div>
            </div>
            <p className="text-sm text-beige-200 leading-relaxed italic">
              "Where Beauty Meets Confidence." Premier luxury salon and ISO certified beauty training academy in Mahabalipuram.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://wa.me/919345861852"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors shadow-md"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-pink-700 hover:bg-pink-600 text-white flex items-center justify-center transition-colors shadow-md"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-blue-700 hover:bg-blue-600 text-white flex items-center justify-center transition-colors shadow-md"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gold-400 mb-4 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Explore Ezhil</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-beige-200">
              <li><Link to="/services" className="hover:text-gold-300 transition-colors">Hair Care & Spa</Link></li>
              <li><Link to="/services?category=Skin Care" className="hover:text-gold-300 transition-colors">HydraFacials & Skin Glow</Link></li>
              <li><Link to="/packages" className="hover:text-gold-300 transition-colors">HD Bridal Packages</Link></li>
              <li><Link to="/services?category=Academy" className="hover:text-gold-300 transition-colors">Beauty Academy Courses</Link></li>
              <li><Link to="/ai-hairstyle" className="hover:text-gold-300 transition-colors">AI Hairstyle Recommender</Link></li>
              <li><Link to="/before-after" className="hover:text-gold-300 transition-colors">Before & After Gallery</Link></li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gold-400 mb-4 flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gold-400" />
              <span>Salon Hours</span>
            </h3>
            <div className="space-y-3 text-sm text-beige-200">
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <span className="block text-white font-medium">Monday – Sunday</span>
                <span className="block text-gold-300 font-semibold text-base mt-0.5">10:00 AM – 9:00 PM</span>
              </div>
              <p className="text-xs text-beige-300">
                ✨ Prior appointment recommended for Bridal consultations & Hair Botox sessions.
              </p>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gold-400 mb-4 flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-gold-400" />
              <span>Visit Our Salon</span>
            </h3>
            <ul className="space-y-3 text-sm text-beige-200">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>127, 2 Thirukazhukundram Road, Opp. TRM Mahal, Mahabalipuram, Tamil Nadu – 603104</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+919345861852" className="hover:text-gold-300 transition-colors">+91 93458 61852</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>contact@ezhilsalon.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-beige-300 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Ezhil Women's Salon & Academy. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <Link to="/admin" className="text-gold-400 hover:underline flex items-center space-x-1">
              <Award className="w-3.5 h-3.5" />
              <span>Owner / Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
