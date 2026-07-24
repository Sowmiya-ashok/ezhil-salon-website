import React, { useState } from 'react';
import { Upload, Sparkles, Scissors, RefreshCw, CheckCircle, ChevronRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AIHairstyle() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [faceShape, setFaceShape] = useState('Oval');
  const [hairType, setHairType] = useState('Wavy');
  const [desiredStyle, setDesiredStyle] = useState('Medium Length');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setRecommendation(null);

    try {
      const res = await fetch('/api/ai/hairstyle-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: selectedImage,
          faceShape,
          hairType,
          desiredStyle
        })
      });
      const data = await res.json();
      if (data.recommendation) {
        setRecommendation(data.recommendation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full inline-flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gemini Vision AI Analysis</span>
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-luxury-dark">
          AI Hairstyle & Color Recommender
        </h1>
        <p className="text-gray-600 text-base">
          Upload your photo and select your facial features to discover the perfect haircut, balayage shade, and keratin treatment tailored for you.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-luxury border border-beige-200 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Image Upload & Inputs */}
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-700">1. Upload Portrait Photo (Optional)</label>
            <div className="border-2 border-dashed border-gold-500/40 hover:border-gold-500 rounded-2xl p-6 text-center bg-beige-50/50 cursor-pointer transition-colors relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              {selectedImage ? (
                <div className="space-y-2">
                  <img src={selectedImage} alt="Uploaded portrait" className="w-32 h-32 rounded-xl object-cover mx-auto shadow-md" />
                  <span className="text-xs text-gold-700 font-semibold block">Photo Loaded Successfully</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-full gold-gradient-bg text-white flex items-center justify-center mx-auto">
                    <Upload className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold text-luxury-dark block">Click or Drag Image Here</span>
                  <span className="text-[11px] text-gray-400 block">PNG, JPG or WEBP up to 5MB</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-semibold text-gray-700">2. Select Your Features</label>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-gray-500 block mb-1">Face Shape</span>
                <select
                  value={faceShape}
                  onChange={(e) => setFaceShape(e.target.value)}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl p-2.5 text-xs font-medium focus:outline-none focus:border-gold-500"
                >
                  <option value="Oval">Oval</option>
                  <option value="Round">Round</option>
                  <option value="Square">Square</option>
                  <option value="Heart">Heart</option>
                </select>
              </div>

              <div>
                <span className="text-[11px] text-gray-500 block mb-1">Current Hair Texture</span>
                <select
                  value={hairType}
                  onChange={(e) => setHairType(e.target.value)}
                  className="w-full bg-beige-50 border border-beige-200 rounded-xl p-2.5 text-xs font-medium focus:outline-none focus:border-gold-500"
                >
                  <option value="Straight">Straight</option>
                  <option value="Wavy">Wavy</option>
                  <option value="Curly">Curly</option>
                  <option value="Fine/Thin">Fine / Thin</option>
                </select>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-gray-500 block mb-1">Desired Look</span>
              <select
                value={desiredStyle}
                onChange={(e) => setDesiredStyle(e.target.value)}
                className="w-full bg-beige-50 border border-beige-200 rounded-xl p-2.5 text-xs font-medium focus:outline-none focus:border-gold-500"
              >
                <option value="Medium Length">Layered Waves & Curtain Bangs</option>
                <option value="Short">Textured Angular Bob</option>
                <option value="Bridal">Royal South Indian Bridal Braid</option>
                <option value="Long">Sleek Straight & Gloss</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full py-3.5 rounded-full font-semibold text-xs text-white gold-gradient-bg hover:opacity-95 shadow-luxury transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>AI Analyzing Features...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate AI Recommendation</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: AI Output */}
        <div className="bg-beige-50 p-6 rounded-2xl border border-beige-200 h-full flex flex-col justify-between">
          {recommendation ? (
            <div className="space-y-5 animate-in fade-in">
              <div className="flex items-center space-x-2 text-gold-700 text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span>AI Recommended Match</span>
              </div>

              <h3 className="font-heading font-bold text-2xl text-luxury-dark">{recommendation.styleName}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{recommendation.description}</p>

              <div className="space-y-3 pt-2">
                <div className="bg-white p-3.5 rounded-xl border border-beige-200">
                  <span className="text-[10px] text-gold-700 font-bold uppercase block">Suggested Color Tone</span>
                  <span className="text-xs font-semibold text-luxury-dark">{recommendation.colorSuggestion}</span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-beige-200">
                  <span className="text-[10px] text-gold-700 font-bold uppercase block">Recommended Treatment</span>
                  <span className="text-xs font-semibold text-luxury-dark">{recommendation.recommendedTreatment}</span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-beige-200">
                  <span className="text-[10px] text-gold-700 font-bold uppercase block">Styling Tip</span>
                  <span className="text-xs text-gray-700 leading-relaxed block">{recommendation.stylingTips}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-beige-200">
                <Link
                  to="/booking"
                  className="w-full gold-gradient-bg text-white font-semibold text-xs py-3 rounded-full flex items-center justify-center space-x-2 shadow-luxury"
                >
                  <Scissors className="w-4 h-4" />
                  <span>Book This Recommended Style</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center my-auto py-12 space-y-3 text-gray-400">
              <Sparkles className="w-12 h-12 mx-auto text-gold-400 animate-pulse" />
              <p className="text-xs font-medium text-luxury-dark">Your personalized AI recommendation will appear here.</p>
              <p className="text-[11px]">Select your face shape and desired look on the left, then click Generate.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
