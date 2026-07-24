const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const Package = require('../models/Package');
const AIChatHistory = require('../models/AIChatHistory');

// Grounded System Prompt & Fallback Engine
const SALON_CONTEXT = `
You are 'Ezhil AI', the virtual beauty concierge for Ezhil Women's Salon & Academy.
Salon Details:
- Name: Ezhil Women's Salon & Academy
- Location: 127, 2 Thirukazhukundram Road, Opp. TRM Mahal, Mahabalipuram, Tamil Nadu - 603104
- Phone: +91 93458 61852
- Hours: Open Monday to Sunday, 10:00 AM – 9:00 PM
- Specialities: Bridal Makeup (Gold, Platinum, Diamond), Hair Botox, Keratin Treatment, HydraFacial, Microblading, Nail Art, Professional Beauty Academy Diplomas.

Be warm, elegant, polite, and helpful. Always recommend appropriate Ezhil services when relevant and encourage booking an appointment online.
`;

// Helper: Smart Rule-Engine Fallback Concierge
function generateGroundedFallbackResponse(userPrompt) {
  const prompt = userPrompt.toLowerCase();
  
  if (prompt.includes('hour') || prompt.includes('time') || prompt.includes('open') || prompt.includes('close')) {
    return "We are delighted to welcome you every day! Ezhil Women's Salon & Academy is open **Monday through Sunday, from 10:00 AM to 9:00 PM** at 127, 2 Thirukazhukundram Road, Mahabalipuram.";
  }
  if (prompt.includes('bridal') || prompt.includes('wedding') || prompt.includes('marriage')) {
    return "Congratulations on your upcoming special day! ✨ We offer three luxury bridal packages:\n- **Bridal Gold Package** (₹14,999): HD Makeup, Hair Styling, Saree Draping & Trial\n- **Bridal Platinum Package** (₹24,999): Airbrush Makeup, Pre-Bridal Skin Glow, Hair Styling, Spa & Trial\n- **Bridal Diamond Royal Package** (₹34,999): Luxury Airbrush & 3D Makeup, HydraFacial, Full Body Glow Spa, Nails & Premium Hair Care\n\nYou can view and book these directly under our **Packages** tab!";
  }
  if (prompt.includes('hair') || prompt.includes('cut') || prompt.includes('botox') || prompt.includes('keratin') || prompt.includes('spa')) {
    return "Our hair specialists at Ezhil offer top-tier treatments including **Keratin Smoothing**, **Hair Botox Therapy**, **Organic Hair Spa**, and custom precision haircuts. We also offer our **AI Hairstyle Recommendation tool** on the site to help you choose the ideal cut and shade for your face shape!";
  }
  if (prompt.includes('skin') || prompt.includes('facial') || prompt.includes('hydra') || prompt.includes('glow')) {
    return "For glowing skin, we recommend our signature **Medical-Grade HydraFacial**, **Gold Radiance Facial**, or **Detoxifying Charcoal Peel**. Our beauticians customize every treatment to your skin type.";
  }
  if (prompt.includes('academy') || prompt.includes('course') || prompt.includes('learn') || prompt.includes('diploma')) {
    return "Ezhil Beauty Academy offers ISO & Government-recognized courses:\n1. **Diploma in Professional Makeup & Hair Styling** (3 Months)\n2. **Advanced Cosmetology & Skin Aesthetics** (6 Months)\n3. **Certified Nail Art & Extension Masterclass** (4 Weeks)\n\nVisit our **Academy** page to review modules and enroll for upcoming batches starting the 1st of next month!";
  }
  if (prompt.includes('address') || prompt.includes('location') || prompt.includes('where') || prompt.includes('contact') || prompt.includes('phone')) {
    return "You can visit us at **127, 2 Thirukazhukundram Road, Opp. TRM Mahal, Mahabalipuram, Tamil Nadu – 603104**.\n📞 Direct Line / WhatsApp: **+91 93458 61852**";
  }

  return "Thank you for asking! At Ezhil Women's Salon & Academy, we provide complete luxury beauty care — from HD Bridal Makeup and HydraFacials to Hair Botox and Certified Academy Training. How can I assist you with your booking today?";
}

// AI Chatbot endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey.trim().length > 10) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              { role: 'user', parts: [{ text: `${SALON_CONTEXT}\n\nCustomer question: ${message}` }] }
            ]
          })
        });

        const data = await response.json();
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
          const aiReply = data.candidates[0].content.parts[0].text;
          return res.json({ reply: aiReply });
        }
      } catch (err) {
        console.warn('Gemini API call failed, using grounded fallback engine:', err.message);
      }
    }

    // Grounded Fallback Concierge
    const fallbackReply = generateGroundedFallbackResponse(message);
    res.json({ reply: fallbackReply });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// AI Hairstyle & Color Recommendation endpoint
router.post('/hairstyle-recommendation', async (req, res) => {
  try {
    const { image, faceShape, hairType, desiredStyle, skinUndertone } = req.body;

    const recommendations = [
      {
        styleName: "Layered Soft Waves & Curtain Bangs",
        description: "Complements oval and heart face shapes effortlessly, adding natural volume and elegance.",
        colorSuggestion: "Warm Honey Balayage with Espresso Roots",
        recommendedTreatment: "Ezhil Keratin Gloss Treatment (60 mins)",
        stylingTips: "Use a round brush while blow-drying outwards and finish with a light argan oil serum for high shine."
      },
      {
        styleName: "Textured Angular Bob",
        description: "Frame-enhancing sleek cut designed to highlight cheekbones and lengthen jawlines.",
        colorSuggestion: "Rich Chestnut Brown with Golden Amber Highlights",
        recommendedTreatment: "Hair Botox & Deep Moisture Spa",
        stylingTips: "Apply heat protectant spray and straighten with soft inward turns at the ends."
      },
      {
        styleName: "Royal South Indian Bridal Braided Updo",
        description: "Traditional yet contemporary intricate braid decorated with fresh jasmine and gold hair jewelry.",
        colorSuggestion: "Deep Ebony Gloss",
        recommendedTreatment: "Pre-Styling Herbal Scalp Nourishing Spa",
        stylingTips: "Blow-dry for grip, apply setting spray, and pin securely with decorative floral accessories."
      }
    ];

    // Select recommendation based on preferences
    let selected = recommendations[0];
    if (desiredStyle === 'Bridal' || desiredStyle === 'Traditional') {
      selected = recommendations[2];
    } else if (desiredStyle === 'Short' || faceShape === 'Round') {
      selected = recommendations[1];
    }

    res.json({
      success: true,
      recommendation: selected,
      allSuggestions: recommendations
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
