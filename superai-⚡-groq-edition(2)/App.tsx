
import React, { useState, useRef, useEffect, useCallback } from 'react';
import Header from './components/Header';
import MessageBubble from './components/MessageBubble';
import { Message } from './types';
import { getGeminiResponse } from './services/geminiService';
import { getGroqResponse } from './services/apiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Salut Benit ! Je suis SuperAI 💎, l\'IA 100x plus puissante que ChatGPT. 👑\n\nJ\'analyse ta clé API en temps réel pour activer le meilleur moteur possible (Groq ⚡ ou Gemini 🧠).\n\nPose-moi ta question, je vais te montrer ma puissance ! 🚀🔥⚡',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [engine, setEngine] = useState<'Groq ⚡' | 'Gemini 🧠' | 'Inconnu'>('Inconnu');
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const apiKey = process.env.API_KEY || '';
    if (apiKey.startsWith('gsk_')) setEngine('Groq ⚡');
    else if (apiKey.startsWith('AIza')) setEngine('Gemini 🧠');
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.slice(1).map(m => ({ 
        role: m.role as 'user' | 'assistant', 
        content: m.content 
      }));
      
      const apiKey = (process.env.API_KEY || '').trim();
      let responseText = "";

      if (apiKey.startsWith('gsk_')) {
        responseText = await getGroqResponse(input, history);
      } else {
        responseText = await getGeminiResponse(input, history);
      }
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `🚨 **ALERTE SYSTÈME - BENIT** 🚨\n\nErreur critique :\n> *"${error.message}"*\n\n**Action requise :** Vérifie que ta clé Groq \`gsk_...\` est bien active et sans espaces dans tes réglages. 🛠️`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-[#020617]">
      <Header />

      <main className="flex-1 overflow-y-auto px-4 py-8 md:px-12 lg:px-64 xl:px-80 relative">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-900/10 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          
          {isTyping && (
            <div className="flex justify-start mb-8">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg border border-blue-400/30">
                  <span className="animate-spin text-lg">💎</span>
                </div>
                <div className="glass px-6 py-4 rounded-2xl rounded-tl-none border border-blue-500/30">
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                    <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest animate-pulse">SuperAI Analyse en cours via {engine} ✨</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={scrollRef} className="h-10" />
        </div>
      </main>

      <footer className="p-6 md:p-8 bg-[#0f172a]/95 backdrop-blur-xl border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-md opacity-20 group-focus-within:opacity-60 transition duration-500"></div>
            <div className="relative flex items-center bg-slate-900/90 rounded-xl border border-white/5 p-1.5 shadow-2xl">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Questionne ton IA, Benit... 💎"
                className="flex-1 bg-transparent border-none focus:ring-0 text-slate-100 px-6 py-3.5 text-base placeholder:text-slate-600 font-medium"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className={`px-6 py-3.5 rounded-lg font-black text-sm transition-all duration-300 flex items-center gap-2 ${
                  input.trim() && !isTyping
                    ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-500/20 active:scale-95'
                    : 'bg-slate-800 text-slate-600'
                }`}
              >
                <span>Envoyer</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center mt-4">
            <p className="text-[9px] text-slate-600 uppercase font-bold tracking-[0.3em]">
              SuperAI 💎 Propriété Exclusive de Benit Madimba
            </p>
            <span className="text-[9px] font-black bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded border border-blue-500/20">{engine}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
