import React, { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Bot, User, BrainCircuit } from "lucide-react";

export default function CopilotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I am your AIOS Intelligence Copilot. I can help analyze grades, suggest lesson plans, or generate practice questions. What do you need?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let reply = "I've analyzed the request. Based on current curriculum vectors, I recommend focusing on quadratic polynomials.";
      
      if (userMsg.toLowerCase().includes("predict") || userMsg.toLowerCase().includes("jee")) {
        reply = "Looking at the longitudinal data, the student has an 82% readiness score for competitive engineering (JEE). I suggest a deep-dive mock test next week.";
      } else if (userMsg.toLowerCase().includes("blueprint") || userMsg.toLowerCase().includes("test")) {
        reply = "I can draft a 20-mark mid-term blueprint prioritizing 'Weak' topics for this cohort. Shall I compile it now?";
      }

      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-[#0052FF] hover:bg-[#0040D0] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-all z-50 animate-bounce-slow"
        >
          <Sparkles className="w-6 h-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white border border-gray-200 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden transition-all duration-300">
          
          {/* Header */}
          <div className="bg-[#121214] text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <BrainCircuit className="w-4 h-4 text-[#0052FF]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black uppercase tracking-wider">AIOS Copilot</span>
                <span className="text-[9px] text-gray-400 font-bold">Intelligence Engine Active</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 h-80 overflow-y-auto p-4 flex flex-col gap-4 bg-[#F7F7F7]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "self-end flex-row-reverse" : "self-start"}`}>
                <div className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center mt-1 ${msg.role === "user" ? "bg-gray-200" : "bg-[#0052FF]/10 text-[#0052FF]"}`}>
                  {msg.role === "user" ? <User className="w-3.5 h-3.5 text-gray-600" /> : <Bot className="w-3.5 h-3.5" />}
                </div>
                <div className={`p-3 rounded-2xl text-xs font-semibold leading-relaxed ${
                  msg.role === "user" 
                    ? "bg-[#0052FF] text-white rounded-tr-sm" 
                    : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 max-w-[85%] self-start">
                <div className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center mt-1 bg-[#0052FF]/10 text-[#0052FF]">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-3 rounded-2xl bg-white border border-gray-200 shadow-sm rounded-tl-sm flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-gray-100 bg-white">
            <form onSubmit={handleSend} className="flex gap-2 items-center relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Copilot for analysis..."
                className="w-full bg-gray-50 border border-gray-200 rounded-full pl-4 pr-10 py-2.5 text-xs font-bold focus:outline-none focus:border-[#0052FF] focus:bg-white transition-all"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="absolute right-1.5 w-8 h-8 bg-[#0052FF] hover:bg-[#0040D0] disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full flex items-center justify-center transition-colors"
              >
                <Send className="w-3.5 h-3.5 ml-0.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
