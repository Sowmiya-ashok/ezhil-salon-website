# Ezhil Women's Salon & Academy — Full-Stack Salon Platform

> **"Where Beauty Meets Confidence."**  
> Premier luxury women's salon and ISO certified beautician academy platform located in Mahabalipuram, Tamil Nadu.

---

## 🌟 Project Overview

**Ezhil Women's Salon & Academy** is a real-world, production-ready full-stack web application designed for a luxury salon business. It provides customers with interactive appointment booking, luxury package selections, an interactive Before & After slider, Gemini AI beauty consultation, and an intuitive Admin Panel for salon management.

### Key Features
- **Luxury UI/UX**: Designed with white, soft beige, gold, and dark brown color palette, featuring glassmorphism and modern typography (*Playfair Display* & *Poppins*).
- **13 Customer-Facing Pages**: Home, About Us, Services, Packages, Gallery, Before & After, Offers, Appointment Booking, AI Beauty Assistant, AI Hairstyle Recommender, Reviews, Team, Contact.
- **Smart Scheduling Engine**: Real-time slot generator calculating availability based on operating hours (10:00 AM – 9:00 PM), service duration, staff schedule, and existing bookings to prevent double-booking.
- **Gemini AI Beauty Concierge**: Grounded chatbot & AI hairstyle/color recommender powered by Gemini API.
- **Customer Portal**: Account dashboard to track upcoming & past appointments, cancel/reschedule bookings, view notifications, and leave reviews.
- **Admin Management Panel**: Full CRUD control panel for salon owner to manage appointments, services, packages, gallery items, offers, staff, courses, reviews, and broadcast alerts.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React, Vite, Tailwind CSS, Lucide Icons |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose Schemas) |
| **Auth** | JSON Web Tokens (JWT) for Customer & Admin roles |
| **Image Storage** | Cloudinary Integration |
| **AI Integration** | Gemini API (Grounded Chatbot & Hairstyle Analysis) |

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally or a MongoDB Atlas connection URI

### 2. Installation
Install dependencies for both client and server:

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 3. Environment Variables
Create a `.env` file in the `/server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ezhil_salon
JWT_SECRET=ezhil_salon_super_secret_jwt_key_2026
CLOUDINARY_CLOUD_NAME=demo
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=secret
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Seed Sample Database
Populate MongoDB with realistic sample data for services, packages, staff, reviews, and academy courses:

```bash
cd server
npm run seed
```

**Default Admin Credentials:**
- Email: `admin@ezhilsalon.com`
- Password: `admin123`

**Default Demo Customer:**
- Email: `customer@example.com`
- Password: `customer123`

### 5. Running the Application
Launch both backend server and frontend development server:

```bash
# Terminal 1: Run Backend Server (Port 5000)
cd server
npm run dev

# Terminal 2: Run Frontend Client (Port 3000)
cd client
npm run dev
```

Open your browser at `http://localhost:3000`.

---

## 📍 Business Location Details
- **Address**: 127, 2 Thirukazhukundram Road, Opp. TRM Mahal, Mahabalipuram, Tamil Nadu – 603104
- **Phone**: +91 93458 61852
- **Hours**: Monday – Sunday (10:00 AM – 9:00 PM)
