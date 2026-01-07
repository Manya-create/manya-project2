
import React, { useState } from 'react';
import { Message, Role } from '../types';
import { geminiService } from '../services/geminiService';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.role === Role.BOT;
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    const buffer = await geminiService.speak(message.content);
    if (buffer) {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.onended = () => setIsPlaying(false);
      source.start();
    } else {
      setIsPlaying(false);
    }
  };

  return (
    <div className={`flex w-full mb-6 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center shadow-sm ${
          isBot ? 'bg-emerald-600 text-white mr-3' : 'bg-slate-200 text-slate-600 ml-3'
        }`}>
          <i className={`fas ${isBot ? 'fa-robot' : 'fa-user'}`}></i>
        </div>
        
        <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed relative ${
          isBot 
            ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-none' 
            : 'bg-emerald-600 text-white rounded-tr-none'
        }`}>
          {message.imageUrl && (
            <div className="mb-3 overflow-hidden rounded-lg border border-white/20 shadow-sm">
              <img src={message.imageUrl} alt="Waste to identify" className="max-h-60 w-full object-cover" />
            </div>
          )}
          
          <div className="whitespace-pre-wrap">
            {message.content}
          </div>

          <div className="flex items-center justify-between mt-3 gap-4">
            <span className={`text-[10px] opacity-60 ${isBot ? 'text-slate-400' : 'text-emerald-100'}`}>
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            
            {isBot && message.content && (
              <button 
                onClick={handleSpeak}
                disabled={isPlaying}
                className={`flex items-center gap-1.5 transition-colors ${
                  isPlaying ? 'text-emerald-500' : 'text-slate-400 hover:text-emerald-600'
                }`}
              >
                <i className={`fas ${isPlaying ? 'fa-volume-up animate-pulse' : 'fa-volume-low'}`}></i>
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {isPlaying ? 'Speaking...' : 'Listen'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
