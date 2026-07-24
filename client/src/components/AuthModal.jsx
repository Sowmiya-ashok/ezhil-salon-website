import React, { useState } from 'react';
import { X, Lock, Mail, User, Phone, Sparkles, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('login'); // 'login', 'register', 'admin'
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register, adminLogin } = useAuth();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
      } else if (mode === 'register') {
        await register(formData.name, formData.email, formData.password, formData.phone);
      } else if (mode === 'admin') {
        await adminLogin(formData.email, formData.password);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-gold-500/20 relative animate-in zoom-in-95">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-gray-400 hover:text-luxury-dark bg-beige-100 hover:bg-beige-200 p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Banner */}
        <div className="gold-gradient-bg p-8 text-white text-center relative overflow-hidden">
          <Sparkles className="w-20 h-20 text-white/10 absolute -right-4 -bottom-4 rotate-12" />
          <h2 className="font-heading text-2xl font-bold mb-1">
            {mode === 'admin' ? 'Owner / Admin Portal' : mode === 'register' ? 'Join Ezhil Beauty' : 'Welcome Back'}
          </h2>
          <p className="text-xs text-gold-100 italic">
            {mode === 'admin' ? 'Manage bookings, staff & salon operations' : 'Sign in to access appointment history & rewards'}
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex border-b border-beige-200 bg-beige-50">
          <button
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 py-3 text-xs font-semibold transition-colors ${
              mode === 'login' ? 'bg-white text-gold-700 border-b-2 border-gold-500' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Customer Sign In
          </button>
          <button
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 py-3 text-xs font-semibold transition-colors ${
              mode === 'register' ? 'bg-white text-gold-700 border-b-2 border-gold-500' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            New Account
          </button>
          <button
            onClick={() => { setMode('admin'); setError(''); }}
            className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center space-x-1 transition-colors ${
              mode === 'admin' ? 'bg-luxury-brown text-gold-300' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Shield className="w-3 h-3" />
            <span>Admin</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 border border-red-200 text-xs p-3 rounded-xl">
              {error}
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="Sowmiya R."
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder={mode === 'admin' ? 'admin@ezhilsalon.com' : 'customer@example.com'}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-beige-50 border border-beige-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="tel"
                  required
                  placeholder="+91 93458 61852"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-beige-50 border border-beige-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-sm text-white gold-gradient-bg hover:opacity-95 shadow-luxury transition-all disabled:opacity-50 mt-2"
          >
            {loading ? 'Authenticating...' : mode === 'register' ? 'Create Account' : mode === 'admin' ? 'Access Admin Panel' : 'Sign In'}
          </button>

          {mode === 'admin' && (
            <p className="text-[11px] text-center text-gray-400 mt-2">
              Default Seed Credentials: <code className="bg-beige-100 text-luxury-dark px-1.5 py-0.5 rounded">admin@ezhilsalon.com</code> / <code className="bg-beige-100 text-luxury-dark px-1.5 py-0.5 rounded">admin123</code>
            </p>
          )}
        </form>

      </div>
    </div>
  );
}
