import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, Scissors, Calendar, User, LogOut, Menu, X, Shield, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Packages', path: '/packages' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Before & After', path: '/before-after' },
    { name: 'Offers', path: '/offers' },
    { name: 'Academy', path: '/services?category=Academy' },
    { name: 'AI Hairstyle', path: '/ai-hairstyle' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Team', path: '/team' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Banner Announcement */}
      <div className="bg-luxury-brown text-gold-200 text-xs py-2 px-4 text-center font-medium flex justify-between items-center max-w-full overflow-hidden">
        <div className="mx-auto flex items-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
          <span>✨ Grand Bridal Season Booking Open! Use Code <strong className="text-white bg-gold-600/40 px-1.5 py-0.5 rounded">BRIDAL20</strong> for 20% OFF</span>
        </div>
        <div className="hidden md:flex items-center space-x-4 text-gold-300">
          <span>📞 +91 93458 61852</span>
          <span>📍 Mahabalipuram</span>
        </div>
      </div>

      {/* Main Glass Navigation */}
      <header className="sticky top-0 z-40 glass-nav border-b border-gold-500/10 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center text-white shadow-luxury group-hover:scale-105 transition-transform">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <span className="font-heading text-xl md:text-2xl font-bold tracking-tight text-luxury-dark block">
                EZHIL
              </span>
              <span className="text-[10px] tracking-widest uppercase font-sans text-gold-700 font-semibold block -mt-1">
                Women's Salon & Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`transition-colors duration-200 hover:text-gold-600 ${
                  isActive(link.path) ? 'text-gold-600 font-semibold border-b-2 border-gold-500 pb-1' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Book Now Button */}
            <Link
              to="/booking"
              className="gold-gradient-bg hover:opacity-95 text-white font-medium text-sm px-5 py-2.5 rounded-full shadow-luxury transition-all flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>

            {/* Auth / Account */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 bg-beige-100 border border-gold-500/30 px-3.5 py-2 rounded-full text-sm font-medium text-luxury-dark hover:border-gold-500 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full gold-gradient-bg text-white flex items-center justify-center text-xs font-bold">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <span className="max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-luxury border border-beige-200 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    {user.role === 'admin' ? (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-gold-700 hover:bg-beige-100 font-semibold"
                      >
                        <Shield className="w-4 h-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    ) : (
                      <Link
                        to="/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-beige-100"
                      >
                        <User className="w-4 h-4" />
                        <span>My Dashboard</span>
                      </Link>
                    )}
                    <button
                      onClick={() => { logout(); setUserDropdownOpen(false); }}
                      className="w-full text-left flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="text-sm font-medium text-luxury-dark hover:text-gold-600 px-4 py-2 rounded-full border border-gold-500/20 hover:border-gold-500 transition-colors"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex xl:hidden items-center space-x-3">
            <Link
              to="/booking"
              className="gold-gradient-bg text-white text-xs font-medium px-3.5 py-2 rounded-full flex items-center space-x-1"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-luxury-dark hover:text-gold-600 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white/95 backdrop-blur-md border-b border-beige-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive(link.path) ? 'bg-gold-50 text-gold-700 font-semibold' : 'text-gray-700 hover:bg-beige-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-beige-200 flex flex-col space-y-2">
              {user ? (
                <>
                  <Link
                    to={user.role === 'admin' ? '/admin' : '/dashboard'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2 text-sm font-medium bg-beige-100 text-luxury-dark rounded-lg"
                  >
                    {user.role === 'admin' ? 'Shield Admin Dashboard' : 'My Account Dashboard'}
                  </Link>
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    className="w-full text-center py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }}
                  className="w-full text-center py-2 text-sm font-medium bg-luxury-dark text-white rounded-lg"
                >
                  Sign In / Register
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      {authModalOpen && <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />}
    </>
  );
}
