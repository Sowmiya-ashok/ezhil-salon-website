import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, RefreshCw, ChevronRight } from 'lucide-react';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Welcome to Ezhil Beauty AI! ✨ I'm your grounded salon concierge. How can I assist you with bridal makeup tiers, hair botox, HydraFacial details, or academy course syllabus today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "What are the differences between Bridal Gold and Platinum packages?",
    "Tell me how Hair Botox works and its duration",
    "What are the fees for the Cosmetology Academy Diploma?",
    "Where is Ezhil Women's Salon located in Mahabalipuram?",
    "What are your daily opening hours?"
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (queryText) => {
    const query = queryText || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, sessionId: 'page-session' })
      });
      const data = await res.json();
      const reply = data.reply || "Thank you! Feel free to book online or call +91 93458 61852.";
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: 'ai', text: "Ezhil Salon is open 10:00 AM – 9:00 PM daily at 127, 2 Thirukazhukundram Road, Mahabalipuram." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="text-gold-700 text-xs font-bold uppercase tracking-widest bg-gold-100 px-3 py-1 rounded-full inline-flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gemini-Powered Beauty AI</span>
        </span>
        <h1 className="font-heading text-4xl font-bold text-luxury-dark">Ezhil AI Beauty Assistant</h1>
        <p className="text-gray-600 text-sm">Grounded answers on salon treatments, bridal bundles, and diploma programs.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-luxury border border-beige-200 h-[600px] flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="gold-gradient-bg text-white p-4 px-6 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg">Ezhil Virtual Concierge</h3>
            <span className="text-xs text-gold-100">Live AI Assistant • Mahabalipuram, TN</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-beige-50/50">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex items-start space-x-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full gold-gradient-bg text-white flex items-center justify-center shrink-0 text-xs">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}
              <div className={`p-4 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                m.sender === 'user' ? 'bg-luxury-brown text-white rounded-tr-none' : 'bg-white text-luxury-dark border border-beige-200 rounded-tl-none shadow-sm'
              }`}>
                <p className="whitespace-pre-line">{m.text}</p>
              </div>
              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-beige-200 text-luxury-dark flex items-center justify-center shrink-0 font-bold text-xs">
                  U
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center space-x-2 text-gold-700 text-xs bg-gold-50 p-3 rounded-xl border border-gold-200 w-max">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing salon catalog and composing response...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Chips */}
        {messages.length <= 3 && (
          <div className="p-3 bg-beige-100 border-t border-beige-200 flex flex-wrap gap-2 text-xs">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="bg-white hover:bg-gold-50 text-luxury-dark border border-gold-500/30 px-3 py-1.5 rounded-full font-medium transition-colors text-left flex items-center space-x-1"
              >
                <span>{q}</span>
                <ChevronRight className="w-3 h-3 text-gold-600" />
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-4 bg-white border-t border-beige-200 flex items-center space-x-3">
          <input
            type="text"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-beige-50 border border-beige-200 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="gold-gradient-bg text-white p-3.5 rounded-full disabled:opacity-50 hover:opacity-95 shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
