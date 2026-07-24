import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle, Users, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          About Ezhil Salon & Academy
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Where Elegance Meets Excellence
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          Founded in Mahabalipuram, Ezhil Women's Salon & Academy was built on a single promise: to provide women with world-class beauty services and empower aspiring beauticians through certified professional education.
        </p>
      </div>

      {/* Founder Section */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-luxury border border-beige-200 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-gold-600" />
            <span>Meet Our Founder & Master Stylist</span>
          </div>
          <h2 className="font-heading text-3xl font-bold text-luxury-dark">Sowmiya Rajan</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            With over 12 years of hands-on experience in international cosmetology, HD bridal makeup, and aesthetic skin therapy, Sowmiya Rajan established Ezhil to bring luxury salon experiences to Mahabalipuram.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed italic border-l-4 border-gold-500 pl-4 bg-gold-50/50 py-2">
            "Beauty is not just about transformation on the surface — it is about honoring the confidence and strength inside every woman who walks through our doors."
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs font-medium text-luxury-dark">
            <div className="bg-beige-100 p-3 rounded-xl border border-beige-200">
              <span className="font-bold text-gold-700 block text-sm">12+ Years</span>
              <span className="text-gray-500">Bridal Mastery</span>
            </div>
            <div className="bg-beige-100 p-3 rounded-xl border border-beige-200">
              <span className="font-bold text-gold-700 block text-sm">ISO Certified</span>
              <span className="text-gray-500">Master Instructor</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
            alt="Sowmiya Rajan"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-luxury-brown text-white p-8 rounded-3xl shadow-xl border border-gold-500/20 space-y-4">
          <div className="w-12 h-12 rounded-full gold-gradient-bg flex items-center justify-center text-white">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-2xl font-bold">Our Mission</h3>
          <p className="text-beige-200 text-sm leading-relaxed">
            To offer every client personalized, hygienic, and premium salon treatments using premium products while providing standard-setting beauty education that creates financial independence for women.
          </p>
        </div>

        <div className="bg-gold-50 border border-gold-200 p-8 rounded-3xl shadow-luxury space-y-4">
          <div className="w-12 h-12 rounded-full bg-luxury-dark flex items-center justify-center text-gold-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-luxury-dark">Our Vision</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            To be recognized across Tamil Nadu as the premier luxury salon brand and most trusted academy for aspiring beauticians, hair stylists, and bridal artists.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-gold-700 text-xs font-bold uppercase tracking-widest">Unmatched Quality</span>
          <h2 className="font-heading text-3xl font-bold text-luxury-dark">Why Choose Ezhil?</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full gold-gradient-bg text-white flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="font-heading font-bold text-base text-luxury-dark">100% Hygienic & Safe</h4>
            <p className="text-xs text-gray-500">Strict medical-grade sterilization for all tools and towels.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full gold-gradient-bg text-white flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-heading font-bold text-base text-luxury-dark">Airbrush & HD Makeup</h4>
            <p className="text-xs text-gray-500">24-hour waterproof bridal makeup tailored for coastal heat.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full gold-gradient-bg text-white flex items-center justify-center mx-auto">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-heading font-bold text-base text-luxury-dark">ISO Certified Academy</h4>
            <p className="text-xs text-gray-500">Government recognized diploma with 100% practical practice.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-luxury border border-beige-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full gold-gradient-bg text-white flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="font-heading font-bold text-base text-luxury-dark">Senior Specialists</h4>
            <p className="text-xs text-gray-500">Experienced beauticians trained in advanced aesthetics.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="gold-gradient-bg text-white rounded-3xl p-10 text-center space-y-4 shadow-2xl">
        <h2 className="font-heading text-3xl font-bold">Ready to Experience Luxury Beauty Care?</h2>
        <p className="text-gold-100 text-sm max-w-xl mx-auto">Book your appointment online or visit our salon in Mahabalipuram.</p>
        <div>
          <Link
            to="/booking"
            className="bg-white text-luxury-dark font-bold text-sm px-8 py-3.5 rounded-full hover:bg-beige-100 transition-colors inline-block shadow-lg"
          >
            Book Appointment Now
          </Link>
        </div>
      </div>

    </div>
  );
}
