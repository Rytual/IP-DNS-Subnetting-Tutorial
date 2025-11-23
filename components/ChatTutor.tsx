import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Loader2, RefreshCcw } from 'lucide-react';
import { ChatMessage, ModuleType } from '../types';
import { askTutor, generateScenario } from '../services/geminiService';

interface ChatTutorProps {
  currentModule: ModuleType;
  contextText: string;
}

export const ChatTutor: React.FC<ChatTutorProps> = ({ currentModule, contextText }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm your NetBot. Confused about this section? Ask me anything or request a 'Scenario' to test your skills!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await askTutor(userMsg, currentModule, contextText);
    
    setIsLoading(false);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
  };

  const handleScenario = async () => {
    setIsLoading(true);
    const scenario = await generateScenario(currentModule);
    setIsLoading(false);
    setMessages(prev => [...prev, { role: 'model', text: scenario }]);
  }

  return (
    <div className="flex flex-col h-full bg-slate-900 border-l border-slate-800">
      <div className="p-4 border-b border-slate-800 bg-slate-900 flex justify-between items-center">
        <h3 className="font-semibold text-slate-200 flex items-center gap-2">
          <MessageCircle size={18} className="text-blue-500" />
          AI Tutor
        </h3>
        <button 
            onClick={handleScenario}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-blue-400 px-2 py-1 rounded border border-slate-700 flex items-center gap-1 transition"
            title="Generate a practice scenario"
        >
            <RefreshCcw size={12}/> Scenario
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-slate-800 text-slate-300 rounded-tl-none border border-slate-700'
            }`}>
               <div className="whitespace-pre-wrap font-sans">{m.text}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-none border border-slate-700">
               <Loader2 className="animate-spin text-blue-500" size={18} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question..."
            className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-4 pr-10 py-3 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-400 disabled:opacity-50 p-1"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
