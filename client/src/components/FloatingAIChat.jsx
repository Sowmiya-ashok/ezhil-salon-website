import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, MessageSquare, Bot, User, RefreshCw, ChevronRight } from 'lucide-react';

export default function FloatingAIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am Ezhil AI, your virtual beauty concierge. ✨ How can I help you discover our salon treatments, bridal packages, or academy courses today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "What's included in the Bridal Platinum Package?",
    "What are your salon opening hours?",
    "Tell me about the HydraFacial treatment",
    "Where is the salon located?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (questionText) => {
    const query = questionText || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, sessionId: 'floating-session' })
      });
      const data = await res.json();
      const aiReply = data.reply || "Thank you for asking! Please visit our salon in Mahabalipuram or call +91 93458 61852 for personalized assistance.";
      
      setMessages((prev) => [...prev, { sender: 'ai', text: aiReply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: 'ai', text: "We are available every day from 10 AM to 9 PM! Feel free to call us directly at +91 93458 61852." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="gold-gradient-bg text-white p-4 rounded-full shadow-luxury hover:scale-105 transition-all flex items-center space-x-2 group"
          title="Chat with Ezhil AI Concierge"
        >
          <Sparkles className="w-6 h-6 animate-pulse text-gold-200" />
          <span className="font-medium text-sm hidden group-hover:inline pr-2 animate-in fade-in">
            Beauty AI Assistant
          </span>
        </button>
      )}

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-white rounded-2xl shadow-2xl border border-gold-500/20 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="gold-gradient-bg text-white px-5 py-4 flex items-center justify-between shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base leading-tight">Ezhil AI Concierge</h3>
                <span className="text-[11px] text-gold-100 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Online • Grounded Beauty Assistant</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-beige-50/50 text-sm">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start space-x-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-full gold-gradient-bg text-white flex items-center justify-center shrink-0 text-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-luxury-brown text-white rounded-tr-none shadow-sm'
                      : 'bg-white text-gray-800 border border-beige-200 shadow-sm rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line text-xs sm:text-sm">{msg.text}</p>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-beige-200 text-luxury-dark flex items-center justify-center shrink-0 text-xs font-bold">
                    U
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center space-x-2 text-gold-700 text-xs bg-gold-50 p-2.5 rounded-xl border border-gold-200 w-max">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Ezhil AI is typing...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 bg-beige-100 border-t border-beige-200 flex flex-wrap gap-1.5 text-xs">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="bg-white hover:bg-gold-50 text-luxury-dark border border-gold-500/20 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors text-left flex items-center space-x-1"
                >
                  <span>{q}</span>
                  <ChevronRight className="w-3 h-3 text-gold-600" />
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 bg-white border-t border-beige-200 flex items-center space-x-2"
          >
            <input
              type="text"
              placeholder="Ask about services, pricing, hours..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-beige-50 border border-beige-200 rounded-full px-4 py-2 text-xs sm:text-sm focus:outline-none focus:border-gold-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="gold-gradient-bg text-white p-2.5 rounded-full disabled:opacity-50 hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
