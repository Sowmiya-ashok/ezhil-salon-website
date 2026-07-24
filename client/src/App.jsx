import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingAIChat from './components/FloatingAIChat';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Packages from './pages/Packages';
import Gallery from './pages/Gallery';
import BeforeAfter from './pages/BeforeAfter';
import Offers from './pages/Offers';
import Booking from './pages/Booking';
import AIAssistant from './pages/AIAssistant';
import AIHairstyle from './pages/AIHairstyle';
import Reviews from './pages/Reviews';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <div className="min-h-screen flex flex-col justify-between bg-beige-50">
            <Navbar />
            
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/before-after" element={<BeforeAfter />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/ai-assistant" element={<AIAssistant />} />
                <Route path="/ai-hairstyle" element={<AIHairstyle />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/team" element={<Team />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>

            <FloatingAIChat />
            <Footer />
          </div>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}
