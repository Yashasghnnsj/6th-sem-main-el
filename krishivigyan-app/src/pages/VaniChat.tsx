import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HiPaperAirplane } from 'react-icons/hi2';
import ReactMarkdown from 'react-markdown';
import { chatWithVani } from '../services/api';

const suggestions = ["What's the best crop for red soil?", "Current MSP for ragi?", "How to treat paddy blast disease?", "Best fertilizer for maize?"];

export default function VaniChat() {
  const location = useLocation();
  const cropContext = (location.state as any)?.cropContext || '';
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput('');
    setMessages((p) => [...p, { role: 'user', content: msg }]);
    setLoading(true);
    const reply = await chatWithVani(msg, messages, cropContext);
    setMessages((p) => [...p, { role: 'assistant', content: reply }]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="gradient-primary pt-6 pb-4 px-5 rounded-b-[40px] text-center">
        <h1 className="text-white text-xl font-serif font-bold">Vani AI</h1>
        <p className="text-white/60 text-xs">Multi-agent farming assistant</p>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <p className="text-3xl">🌿</p>
            <p className="text-gray-500 text-sm mt-2 mb-4">Ask me anything about farming</p>
            <div className="space-y-2 max-w-xs mx-auto">
              {suggestions.map((s, i) => (
                <button key={i} onClick={() => setInput(s)}
                  className="w-full text-left glass rounded-xl px-4 py-2.5 text-sm text-gray-600 active:scale-[0.98] transition">{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.role === 'user' ? 'bg-accent text-black rounded-br-md' : 'bg-gray-800 text-gray-100 rounded-bl-md'}`}>
              {m.role === 'assistant' ? <ReactMarkdown>{m.content}</ReactMarkdown> : m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start"><div className="bg-gray-800 rounded-2xl px-4 py-3 text-sm text-gray-300 rounded-bl-md"><span className="inline-flex gap-1"><span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0s' }} /><span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} /><span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} /></span><span className="ml-2">Agents working...</span></div></div>
        )}
      </div>

      <div className="px-4 pb-4 pt-2">
        <div className="flex gap-2 glass-strong rounded-2xl p-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Ask about farming..." className="flex-1 bg-transparent px-3 py-2 text-sm outline-none" />
          <button onClick={send} disabled={loading || !input.trim()}
            className="p-2 rounded-xl bg-accent text-black disabled:opacity-40 active:scale-95 transition">
            <HiPaperAirplane className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
