import React, { useState, useEffect, useRef } from 'react';
import { chatWithTutor } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, X, Sparkles, Maximize2, Minimize2 } from 'lucide-react';

interface AITutorProps {
  currentLessonTitle?: string;
  isOpen: boolean;
  onClose: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

const AITutor: React.FC<AITutorProps> = ({ currentLessonTitle, isOpen, onClose, isExpanded, onToggleExpand }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Chào em! Thầy là gia sư AI. Em có thắc mắc gì về bài học không? Thầy có thể giải thích thêm hoặc ra câu hỏi đố vui cho em nhé!',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    // Format history for Gemini
    const apiHistory = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    // Context aware prompt
    const responseText = await chatWithTutor(apiHistory, userMsg.text, currentLessonTitle);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText || "Thầy đang suy nghĩ...",
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsThinking(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed bottom-4 right-4 bg-white shadow-2xl rounded-2xl border border-slate-200 flex flex-col transition-all duration-300 z-50 overflow-hidden ${isExpanded ? 'w-96 h-[600px] md:w-[500px] md:h-[700px]' : 'w-80 h-[500px]'}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex justify-between items-center text-white shrink-0">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-white/20 rounded-full">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm">Gia Sư AI</h3>
            <p className="text-[10px] text-indigo-100 opacity-90">Hỗ trợ học tập 24/7</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button onClick={onToggleExpand} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
            {isExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-3 text-sm shadow-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isThinking && (
          <div className="flex justify-start">
            <div className="bg-white text-slate-500 border border-slate-200 rounded-2xl rounded-bl-none p-3 text-xs flex items-center space-x-2 shadow-sm">
              <Sparkles size={14} className="animate-spin text-purple-500" />
              <span>Thầy đang soạn câu trả lời...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-t border-slate-100 shrink-0">
        {currentLessonTitle && messages.length < 2 && (
          <div className="mb-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button 
              onClick={() => { setInput(`Tóm tắt nội dung bài ${currentLessonTitle} giúp em với.`); }}
              className="whitespace-nowrap px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs rounded-full border border-indigo-100 hover:bg-indigo-100 transition-colors"
            >
              Tóm tắt bài học
            </button>
            <button 
              onClick={() => { setInput(`Cho em xin một vài ví dụ thực tế về bài học này.`); }}
              className="whitespace-nowrap px-3 py-1.5 bg-purple-50 text-purple-700 text-xs rounded-full border border-purple-100 hover:bg-purple-100 transition-colors"
            >
              Ví dụ thực tế
            </button>
          </div>
        )}
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nhập câu hỏi..."
            className="w-full pl-4 pr-12 py-3 bg-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isThinking}
            className={`absolute right-2 p-2 rounded-lg transition-all ${
              input.trim() ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-200 text-slate-400'
            }`}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;