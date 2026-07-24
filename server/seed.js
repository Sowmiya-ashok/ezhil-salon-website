const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Admin = require('./models/Admin');
const Staff = require('./models/Staff');
const Service = require('./models/Service');
const Package = require('./models/Package');
const Gallery = require('./models/Gallery');
const Offer = require('./models/Offer');
const Appointment = require('./models/Appointment');
const Review = require('./models/Review');
const Notification = require('./models/Notification');
const AcademyCourse = require('./models/AcademyCourse');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ezhil_salon';

async function seedData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('🌱 Connected to MongoDB for seeding...');

    // Clear existing
    await User.deleteMany({});
    await Admin.deleteMany({});
    await Staff.deleteMany({});
    await Service.deleteMany({});
    await Package.deleteMany({});
    await Gallery.deleteMany({});
    await Offer.deleteMany({});
    await Appointment.deleteMany({});
    await Review.deleteMany({});
    await Notification.deleteMany({});
    await AcademyCourse.deleteMany({});

    console.log('🧹 Existing collections cleared.');

    // 1. Admin Seed
    const admin = new Admin({
      name: 'Ezhil Owner',
      email: 'admin@ezhilsalon.com',
      password: 'admin123',
      role: 'admin'
    });
    await admin.save();
    console.log('✅ Admin user created: admin@ezhilsalon.com / admin123');

    // 2. Demo Customer Seed
    const customer = new User({
      name: 'Sowmiya R.',
      email: 'customer@example.com',
      password: 'customer123',
      phone: '+91 98765 43210',
      role: 'customer'
    });
    await customer.save();
    console.log('✅ Demo customer created: customer@example.com / customer123');

    // 3. Staff Members Seed
    const staffMembers = await Staff.insertMany([
      {
        name: 'Sowmiya Rajan',
        role: 'Founder & Master Stylist',
        experience: '12+ Years',
        specialization: ['Bridal Makeup', 'Hair Botox', 'Cosmetology'],
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        rating: 5.0,
        bio: 'Founder of Ezhil Women’s Salon & Academy. Trained internationally in HD bridal transformations and hair aesthetics.'
      },
      {
        name: 'Ananya Priya',
        role: 'Skin & HydraFacial Specialist',
        experience: '8+ Years',
        specialization: ['HydraFacial', 'Chemical Peels', 'Anti-Aging Therapy'],
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        bio: 'Dermatology-certified skin practitioner specializing in glow facial treatments and medical acne management.'
      },
      {
        name: 'Deepika V.',
        role: 'Senior Airbrush Makeup Artist',
        experience: '7+ Years',
        specialization: ['Airbrush Makeup', 'South Indian Bridal', 'Saree Draping'],
        image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        bio: 'Expert in long-lasting waterproof airbrush bridal makeup and traditional Muhurtham saree styling.'
      },
      {
        name: 'Meera Nair',
        role: 'Nail Artist & Academy Instructor',
        experience: '6+ Years',
        specialization: ['3D Nail Art', 'Gel Extensions', 'Nail Academy'],
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        bio: 'Certified nail technician master instructor heading the hands-on practicals at Ezhil Beauty Academy.'
      }
    ]);
    console.log(`✅ ${staffMembers.length} Staff members seeded.`);

    // 4. Services Seed
    const services = await Service.insertMany([
      {
        name: 'Signature HD Bridal Makeup & Styling',
        category: 'Makeup',
        subCategory: 'Bridal',
        description: 'HD camera-ready bridal makeup, hairstyling, flower arrangement, saree draping, and jewelry setting.',
        duration: 180,
        price: 12500,
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
        popular: true
      },
      {
        name: 'Airbrush Waterproof Bridal Makeup',
        category: 'Makeup',
        subCategory: 'Bridal',
        description: 'Ultra-lightweight, 24-hour sweatproof airbrush finish designed for humid climates and long wedding events.',
        duration: 210,
        price: 18500,
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
        popular: true
      },
      {
        name: 'Organic Hair Spa & Deep Conditioning',
        category: 'Hair',
        subCategory: 'Hair Spa',
        description: 'Argan oil infused hot oil massage, steam treatment, repair mask, and wash for smooth silky hair.',
        duration: 60,
        price: 1800,
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
        popular: true
      },
      {
        name: 'Hair Botox Restoration Therapy',
        category: 'Hair',
        subCategory: 'Hair Treatments',
        description: 'Formaldehyde-free intensive protein therapy that restores damaged cuticles and eliminates frizz for 4-6 months.',
        duration: 150,
        price: 5500,
        image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80',
        popular: true
      },
      {
        name: 'Keratin Hair Smoothing & Gloss Treatment',
        category: 'Hair',
        subCategory: 'Hair Treatments',
        description: 'Deep keratin infusion for ultra-straight, glossy, manageable hair with thermal styling lock.',
        duration: 180,
        price: 6500,
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
        popular: false
      },
      {
        name: 'Medical-Grade 7-in-1 HydraFacial',
        category: 'Skin Care',
        subCategory: 'Facials',
        description: 'Deep pore cleansing, diamond microdermabrasion, salicylic peel, hyaluronic acid infusion & LED light therapy.',
        duration: 75,
        price: 3500,
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
        popular: true
      },
      {
        name: '24K Pure Gold Radiance Facial',
        category: 'Skin Care',
        subCategory: 'Facials',
        description: 'Luxury anti-aging facial infused with real 24k gold leaf foil for instant skin brightening and firming.',
        duration: 90,
        price: 2800,
        image: 'https://images.unsplash.com/photo-1512290900673-7002fe5cd6a6?auto=format&fit=crop&w=800&q=80',
        popular: false
      },
      {
        name: 'Luxury Gel Nail Extensions & 3D Art',
        category: 'Nail Care',
        subCategory: 'Nail Art',
        description: 'Polygel nail extensions, custom length shaping, gel polish, and Swarovski crystal / glitter nail artwork.',
        duration: 90,
        price: 2200,
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
        popular: true
      },
      {
        name: 'Spa Pedicure & Herbal Foot Scrub',
        category: 'Nail Care',
        subCategory: 'Pedicure',
        description: 'Exfoliating herbal sea salt soak, cuticle care, heel callous buffing, massage, and nail polish.',
        duration: 45,
        price: 1200,
        image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80',
        popular: false
      }
    ]);
    console.log(`✅ ${services.length} Services seeded.`);

    // 5. Packages Seed
    const packages = await Package.insertMany([
      {
        name: 'Bridal Gold Package',
        category: 'Bridal',
        description: 'Complete essential makeover for Muhurtham and Reception events.',
        includedServices: [
          'HD Bridal Makeup & Hair Styling',
          'Pre-Bridal Glow Facial',
          'Full Body Waxing & De-Tan',
          'Classic Gel Pedicure & Manicure',
          'Saree Draping & Floral Hair Decor'
        ],
        duration: 360,
        originalPrice: 18500,
        packagePrice: 14999,
        popular: false,
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Bridal Platinum Airbrush Package',
        category: 'Bridal',
        description: 'Our most sought-after luxury bridal makeover package with airbrush perfection.',
        includedServices: [
          '24-Hour Airbrush Waterproof Makeup',
          'HydraFacial Skin Rejuvenation Session',
          'Hair Botox or Organic Keratin Spa',
          '3D Designer Bridal Gel Nails',
          'Full Body Glow Scrub & Polish',
          'Pre-Wedding Trial Makeover'
        ],
        duration: 480,
        originalPrice: 31000,
        packagePrice: 24999,
        popular: true,
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Bridal Diamond Royal Package',
        category: 'Bridal',
        description: 'Ultimate VIP luxury experience tailored for high-profile weddings and multi-day celebrations.',
        includedServices: [
          '2x Airbrush & 3D HD Makeover (Muhurtham + Reception)',
          '2x Pre-Bridal HydraFacial Sessions',
          'Hair Botox Therapy + Custom Hair Highlights',
          'Full Body Gold Radiance Polish & Massage',
          'Swarovski Gel Nail Extensions',
          'Dedicated Personal Stylist & Assistant'
        ],
        duration: 600,
        originalPrice: 45000,
        packagePrice: 34999,
        popular: false,
        image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Hair Care Revival Combo',
        category: 'Hair',
        description: 'Revitalize dull hair with our combined hair spa and haircut package.',
        includedServices: [
          'Organic Argan Oil Hair Spa',
          'Precision Style Cut & Blow Dry',
          'Scalp Detox Scrub',
          'Split-End Trimming'
        ],
        duration: 90,
        originalPrice: 3200,
        packagePrice: 2499,
        popular: false,
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80'
      }
    ]);
    console.log(`✅ ${packages.length} Packages seeded.`);

    // 6. Offers Seed
    const offers = await Offer.insertMany([
      {
        title: 'Grand Bridal Season Discount',
        code: 'BRIDAL20',
        discountPercent: 20,
        description: 'Get 20% flat discount on all Platinum & Diamond Bridal Packages when booked 30 days in advance.',
        validUntil: new Date('2026-12-31'),
        bannerImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'HydraFacial Glow Special',
        code: 'GLOW15',
        discountPercent: 15,
        description: 'Enjoy 15% discount on 7-in-1 Medical HydraFacial sessions on weekdays (Mon-Thu).',
        validUntil: new Date('2026-09-30'),
        bannerImage: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Academy Early Bird Offer',
        code: 'ACADEMY10',
        discountPercent: 10,
        description: 'Register for upcoming Cosmetology or Makeup Diploma batch and receive 10% instant fee waiver.',
        validUntil: new Date('2026-08-31'),
        bannerImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
      }
    ]);
    console.log(`✅ ${offers.length} Offers seeded.`);

    // 7. Gallery Seed
    const galleryItems = await Gallery.insertMany([
      {
        title: 'Traditional South Indian Muhurtham Bride',
        category: 'Bridal',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
        description: 'Flawless HD bridal look featuring traditional temple jewelry and fresh jasmine poolajada.'
      },
      {
        title: 'Hair Botox Transformation',
        category: 'BeforeAfter',
        beforeImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
        afterImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
        description: 'Dramatic elimination of frizzy curls restored to smooth, silky reflective shine.'
      },
      {
        title: '7-in-1 HydraFacial Skin Glow',
        category: 'Skin',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
        description: 'Deeply cleansed pores with instant glass-skin radiance after one HydraFacial session.'
      },
      {
        title: 'Polygel 3D Nail Art & Swarovski Crystals',
        category: 'Nails',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
        description: 'Custom bridal nail extensions with hand-painted gold embellishments.'
      },
      {
        title: 'Ezhil Beauty Academy Hands-on Training',
        category: 'Academy',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        description: 'Students receiving 1-on-1 practical training in airbrush makeup techniques.'
      }
    ]);
    console.log(`✅ ${galleryItems.length} Gallery items seeded.`);

    // 8. Reviews Seed
    const reviews = await Review.insertMany([
      {
        name: 'Priya Sundaram',
        serviceName: 'Bridal Platinum Airbrush Package',
        rating: 5,
        comment: 'Sowmiya ma’am and team made me look like an absolute queen on my wedding day in Mahabalipuram! The airbrush makeup stayed completely flawless from morning Muhurtham till evening reception.',
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
        approved: true
      },
      {
        name: 'Kavitha Radhakrishnan',
        serviceName: '7-in-1 HydraFacial',
        rating: 5,
        comment: 'The HydraFacial treatment at Ezhil is on par with top Chennai clinics! My skin was glowing for weeks. Highly professional staff and super clean ambience.',
        photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
        approved: true
      },
      {
        name: 'Divya Nagesh',
        serviceName: 'Diploma in Cosmetology (Academy)',
        rating: 5,
        comment: 'Enrolling in Ezhil Beauty Academy was the best career decision I made. The hands-on practical experience and ISO certificate helped me start my own home salon confidently!',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        approved: true
      }
    ]);
    console.log(`✅ ${reviews.length} Reviews seeded.`);

    // 9. Academy Courses Seed
    const courses = await AcademyCourse.insertMany([
      {
        title: 'Diploma in Professional Makeup & Hair Styling',
        duration: '3 Months',
        fee: 35000,
        level: 'Beginner to Advanced',
        certification: 'Government Recognized & ISO 9001 Certified Diploma',
        description: 'Master the art of HD bridal makeup, airbrush techniques, hairstyle sculpting, saree draping, and client consultation.',
        modules: [
          'Skin prep & color wheel theory',
          'HD & Airbrush application secrets',
          'South Indian Muhurtham & Reception looks',
          'Bridal saree draping & hair accessory placement',
          'Portfolio photoshoot & client management'
        ],
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
        upcomingBatch: 'Batch starts 1st & 15th of next month'
      },
      {
        title: 'Advanced Cosmetology & Skin Aesthetics Masterclass',
        duration: '6 Months',
        fee: 55000,
        level: 'Intermediate to Master Level',
        certification: 'International Aesthetician Master Certification',
        description: 'Comprehensive clinical skin care training including HydraFacial machine operation, chemical peeling, anti-aging therapies, and acne management.',
        modules: [
          'Dermatology foundations & skin analysis',
          'HydraFacial machine hands-on operation',
          'Organic & chemical skin exfoliation',
          'Scalp treatment & hair restoration science',
          'Salon business startup blueprint'
        ],
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
        upcomingBatch: 'Enrollments open for next batch'
      },
      {
        title: 'Certified Nail Extension & 3D Art Masterclass',
        duration: '4 Weeks',
        fee: 18000,
        level: 'All Levels',
        certification: 'Certified Nail Technician Diploma',
        description: 'Practical training covering acrylic, gel, polygel nail extensions, tip application, electric drill shaping, and 3D crystal art.',
        modules: [
          'Nail anatomy & sanitation standards',
          'Acrylic & Polygel extension techniques',
          'UV/LED gel polishing & ombre gradients',
          '3D acrylic flowers & crystal nail jewelry',
          'Speed filing & maintenance removal'
        ],
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
        upcomingBatch: 'Weekend & Weekday options available'
      }
    ]);
    console.log(`✅ ${courses.length} Academy Courses seeded.`);

    console.log('\n🎉 ALL SEED DATA SUCCESSFULLY INSTALLED FOR EZHIL SALON & ACADEMY!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedData();
