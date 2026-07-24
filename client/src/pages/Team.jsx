import React, { useState, useEffect } from 'react';
import { Star, Award, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Team() {
  const [staff, setStaff] = useState([]);

  useEffect(() => {
    fetch('/api/staff')
      .then(res => res.json())
      .then(data => Array.isArray(data) && setStaff(data))
      .catch(console.error);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full">
          Master Beauticians & Instructors
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          Meet Our Senior Team
        </h1>
        <p className="text-gray-600 text-base">
          Our certified specialists bring international expertise, artistic passion, and gentle care to every treatment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {staff.map((member) => (
          <div
            key={member._id}
            className="bg-white rounded-3xl overflow-hidden shadow-luxury border border-beige-200 luxury-card-hover flex flex-col justify-between"
          >
            <div>
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 bg-luxury-dark/80 text-gold-300 text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm flex items-center space-x-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>{member.rating || 4.9}</span>
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div>
                  <span className="text-[11px] font-bold text-gold-700 uppercase tracking-widest block">
                    {member.experience} Experience
                  </span>
                  <h3 className="font-heading font-bold text-xl text-luxury-dark">{member.name}</h3>
                  <p className="text-xs font-semibold text-gray-500">{member.role}</p>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed italic">
                  "{member.bio}"
                </p>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-bold text-luxury-dark uppercase block">Specializations:</span>
                  {member.specialization && member.specialization.map((spec, idx) => (
                    <div key={idx} className="flex items-center space-x-1.5 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-beige-100 mt-4">
              <Link
                to="/booking"
                className="w-full gold-gradient-bg text-white text-xs font-semibold py-2.5 rounded-full flex items-center justify-center space-x-1 shadow-md hover:opacity-90"
              >
                <span>Book Session With {member.name.split(' ')[0]}</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
