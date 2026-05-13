import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { getConciergeResponse } from '../services/geminiService';
import { createChatSession, saveMessage } from '../services/dbService';
import { cn } from '../lib/utils';

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Welcome to The Colonnade Hotel London. I am your Virtual Concierge, and I'd be absolutely delighted to assist you with your stay today. How may I help you?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatId, setChatId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session
  useEffect(() => {
    let isMounted = true;
    const initChat = async () => {
      try {
        if (!chatId) {
          const id = await createChatSession();
          if (id && isMounted) {
            setChatId(id);
            await saveMessage(id, messages[0]);
          }
        }
      } catch (err) {
        console.error("Failed to initialize chat session:", err);
      }
    };
    initChat();
    return () => { isMounted = false; };
  }, [chatId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Save user message to Firestore
    if (chatId) {
      saveMessage(chatId, userMessage);
    }

    try {
      const response = await getConciergeResponse([...messages, userMessage]);
      const assistantMessage: Message = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
      
      // Save assistant response to Firestore
      if (chatId) {
        saveMessage(chatId, assistantMessage);
      }
    } catch (error) {
       setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto frosted-glass rounded-[40px] overflow-hidden">
      {/* Chat Header */}
      <div className="bg-white/5 text-gold px-8 py-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-white/5">
            <span className="font-serif text-xl italic">C</span>
          </div>
          <div>
            <h2 className="font-serif text-lg tracking-wider">The Concierge</h2>
            <p className="text-[9px] uppercase tracking-[0.4em] opacity-60">Status: Dedicated</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest bg-gold/10 px-4 py-1.5 rounded-full border border-gold/20 text-gold font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          Always Available
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 chat-scroll">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex w-full",
                msg.role === 'user' ? "justify-end" : "justify-start"
              )}
            >
              <div className={cn(
                "flex max-w-[85%] gap-4",
                msg.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}>
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] border transition-all duration-500",
                  msg.role === 'user' 
                    ? "bg-gold border-gold text-white" 
                    : "bg-white/10 border-white/10 text-gold"
                )}>
                  {msg.role === 'user' ? "U" : "CC"}
                </div>
                <div className={cn(
                  "px-5 py-4 rounded-2xl text-sm leading-relaxed",
                  msg.role === 'user' 
                    ? "bg-gold/80 text-white rounded-tr-none shadow-xl shadow-gold/5" 
                    : "bg-white/5 text-slate-100 border border-white/5 rounded-tl-none"
                )}>
                  <div className="markdown-body">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 text-gold flex items-center justify-center">
               <Loader2 className="w-4 h-4 animate-spin" />
             </div>
             <div className="px-5 py-4 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3">
               <div className="flex gap-1">
                 <span className="w-1 h-1 bg-gold/50 rounded-full animate-bounce" />
                 <span className="w-1 h-1 bg-gold/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                 <span className="w-1 h-1 bg-gold/50 rounded-full animate-bounce [animation-delay:0.4s]" />
               </div>
               <span className="text-[11px] text-slate-500 uppercase tracking-widest font-medium">Researching request</span>
             </div>
          </motion.div>
        )}
      </div>

      {/* Suggestion Chips */}
      <div className="px-8 py-4 flex gap-3 overflow-x-auto no-scrollbar bg-black/10">
        {['Our Suites', 'Breakfast Times', 'Dining Tips', 'Getting Here'].map((text) => (
          <button
            key={text}
            onClick={() => setInput(text)}
            className="whitespace-nowrap px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-medium text-slate-300 hover:bg-gold hover:text-white hover:border-gold transition-all duration-300"
          >
            {text}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-8 bg-black/20 border-t border-white/10">
        <div className="relative flex items-center bg-white/5 rounded-full border border-white/10 px-2 py-2 focus-within:border-gold/50 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="How may I assist you?"
            className="w-full bg-transparent border-none py-2 px-6 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-3 bg-gold text-white rounded-full disabled:opacity-30 hover:opacity-90 transition-all shadow-lg shadow-gold/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
