
import React, { useState, useRef, useEffect } from 'react';
import { Role, Message } from './types';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: Role.BOT,
      content: "Hello! I'm your Waste Management Explainer. ♻️\n\nYou can ask me questions about recycling, or even upload a photo of an item and I'll tell you which bin it goes in! How can I help?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async (text: string = input) => {
    const trimmedInput = text.trim();
    if (!trimmedInput && !selectedImage) return;
    if (isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content: trimmedInput || (selectedImage ? "What is this item and how do I dispose of it?" : ""),
      timestamp: new Date(),
      imageUrl: selectedImage || undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    const currentImage = selectedImage;
    setSelectedImage(null);
    setIsTyping(true);

    const botMessageId = (Date.now() + 1).toString();
    const botMessagePlaceholder: Message = {
      id: botMessageId,
      role: Role.BOT,
      content: '',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessagePlaceholder]);

    let accumulatedResponse = '';
    await geminiService.sendMessageStream(
      trimmedInput, 
      (chunk) => {
        accumulatedResponse += chunk;
        setMessages(prev => 
          prev.map(msg => msg.id === botMessageId ? { ...msg, content: accumulatedResponse } : msg)
        );
      },
      currentImage || undefined
    );

    setIsTyping(false);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar onSelectTopic={(topic) => handleSend(`Can you explain: ${topic}?`)} />
      
      <main className="flex-1 flex flex-col h-full relative">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Knowledge Assistant
            </h2>
            <p className="text-xs text-slate-400 font-medium">Visual ID & Waste Explainer</p>
          </div>
          <div className="flex gap-4">
             <div className="hidden lg:flex flex-col items-end">
               <span className="text-xs font-semibold text-slate-500">Multimodal</span>
               <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 rounded-full border border-emerald-100 uppercase font-bold tracking-wider">Vision + Voice</span>
             </div>
          </div>
        </header>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 md:p-8 space-y-2 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5"
        >
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && messages[messages.length-1].content === '' && (
            <div className="flex justify-start mb-6">
               <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
                 <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                 <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
               </div>
            </div>
          )}
        </div>

        <div className="p-4 md:p-6 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
          {selectedImage && (
            <div className="max-w-4xl mx-auto mb-4 flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-dashed border-emerald-300">
              <div className="relative h-16 w-16 bg-white rounded-lg overflow-hidden border border-slate-200">
                <img src={selectedImage} alt="Preview" className="h-full w-full object-cover" />
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-0 right-0 bg-red-500 text-white w-5 h-5 flex items-center justify-center rounded-bl-lg hover:bg-red-600 transition-colors"
                >
                  <i className="fas fa-times text-[10px]"></i>
                </button>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-emerald-700">Image Attached</p>
                <p className="text-[10px] text-slate-500">Gemini will analyze this photo for segregation rules.</p>
              </div>
            </div>
          )}

          <div className="max-w-4xl mx-auto relative group flex gap-3">
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-shrink-0 bg-slate-100 hover:bg-slate-200 text-slate-600 w-12 h-12 md:w-14 md:h-14 rounded-2xl transition-all flex items-center justify-center border border-slate-200 active:scale-95"
              title="Upload image for waste identification"
            >
              <i className="fas fa-camera md:text-lg"></i>
            </button>
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={selectedImage ? "Ask about this item..." : "Ask about segregation, recycling, composting..."}
                className="w-full h-12 md:h-14 bg-slate-50 border border-slate-200 rounded-2xl px-6 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-inner placeholder:text-slate-400 text-sm md:text-base"
              />
              <div className="absolute right-2 top-2 bottom-2 flex items-center">
                <button
                  onClick={() => handleSend()}
                  disabled={isTyping || (!input.trim() && !selectedImage)}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white px-4 md:px-6 h-full rounded-xl transition-all flex items-center gap-2 font-medium shadow-sm active:scale-95 text-sm md:text-base"
                >
                  <span className="hidden md:inline">Analyze</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
          <p className="text-center text-[10px] text-slate-400 mt-3 uppercase tracking-widest font-bold">
            Grounded AI Knowledge • Process Explanation Only
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
