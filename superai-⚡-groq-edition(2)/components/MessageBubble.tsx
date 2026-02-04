
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex w-full mb-8 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] gap-4 ${isAssistant ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center shadow-md ${
          isAssistant 
            ? 'bg-gradient-to-br from-blue-600 to-indigo-700 border border-blue-400/30' 
            : 'bg-slate-700 border border-slate-600'
        }`}>
          <span className="text-lg">{isAssistant ? '💎' : '👤'}</span>
        </div>
        
        <div className="flex flex-col gap-2">
          <div className={`px-5 py-3 rounded-2xl shadow-xl leading-relaxed text-sm md:text-base ${
            isAssistant 
              ? 'glass text-slate-100 rounded-tl-none' 
              : 'bg-blue-600 text-white rounded-tr-none'
          }`}>
            {message.content.split('\n').map((line, i) => (
              <p key={i} className={line === '' ? 'h-4' : 'mb-1 last:mb-0'}>
                {line}
              </p>
            ))}
          </div>
          
          <div className={`text-[10px] text-slate-500 flex items-center gap-2 ${!isAssistant && 'justify-end'}`}>
            <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            {isAssistant && <span className="text-blue-400/60 font-medium">• Analyse complète ⚡</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
