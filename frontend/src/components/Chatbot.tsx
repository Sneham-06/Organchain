'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Brain, Sparkles } from 'lucide-react';
import { sendChatMessage, ChatMessage } from '@/services/chat';

const SUGGESTIONS = [
  { label: '🩸 Where to Add Donor', query: 'Where to register a donor?' },
  { label: '🩺 Where to Add Recipient', query: 'Where to register a recipient?' },
  { label: '🧬 Compatibility Rules', query: 'How does compatibility matching work?' },
  { label: '🔗 Blockchain Ledger', query: 'Why does OrganChain use blockchain?' },
  { label: '📦 Transport Tracking', query: 'How does real-time transport tracking work?' },
  { label: '⚙️ Settings & Password', query: 'Where can I reset my password or change settings?' },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `👋 Hello! I am the **OrganChain Assistant**.\n\nI can answer medical compatibility rules, blockchain allocation, IoT tracking, as well as provide **step-by-step navigation guidelines** (e.g. *where to register a donor or recipient*).\n\nClick a suggestion below or ask me anything!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: text };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Send chat history (excluding the very first welcome message if it doesn't represent real query history)
      const apiResponse = await sendChatMessage(
        updatedMessages.filter((_, idx) => idx > 0 || updatedMessages[0].role === 'user')
      );

      setMessages((prev) => [...prev, { role: 'assistant', content: apiResponse.content }]);
    } catch (error) {
      console.error('Chatbot request failed:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            '❌ **Connection Error:** I was unable to reach the API server. Please make sure the backend server is running and try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  // Helper to render simple markdown formatting safely inside React
  const renderMessageContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      let text = line;

      // Handle list items
      const isBullet = text.trim().startsWith('- ') || text.trim().startsWith('* ');
      if (isBullet) {
        text = text.trim().replace(/^[-*]\s+/, '');
      }

      const elements: React.ReactNode[] = [];
      const parts = text.split(/\*\*([^*]+)\*\*/g);

      parts.forEach((part, index) => {
        if (index % 2 === 1) {
          elements.push(
            <strong key={index} className="font-bold text-slate-900 dark:text-white">
              {part}
            </strong>
          );
        } else {
          elements.push(part);
        }
      });

      if (isBullet) {
        return (
          <li
            key={i}
            className="ml-4 list-disc text-xs md:text-sm mb-1 leading-relaxed text-slate-700 dark:text-zinc-300"
          >
            {elements}
          </li>
        );
      }

      return (
        <p
          key={i}
          className="text-xs md:text-sm mb-1.5 leading-relaxed text-slate-700 dark:text-zinc-300 break-words"
        >
          {elements}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      {/* ── CHAT WINDOW ── */}
      {isOpen && (
        <div
          className="mb-4 w-[92vw] sm:w-[380px] md:w-[400px] h-[500px] max-h-[75vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl border transition-all duration-300 animate-in fade-in slide-in-from-bottom-5"
          style={{
            background: 'var(--dash-card)',
            borderColor: 'var(--dash-border)',
            backdropFilter: 'blur(24px)',
          }}
        >
          {/* Header */}
          <div
            className="p-4 flex items-center justify-between shadow-md"
            style={{
              background: 'linear-gradient(135deg, var(--dash-cyan) 0%, var(--dash-violet) 100%)',
            }}
          >
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                <Brain size={18} className="text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-wide flex items-center gap-1.5">
                  OrganChain AI Assistant
                  <Sparkles size={12} className="text-amber-300 animate-pulse" />
                </h3>
                <span className="text-[10px] text-emerald-300 font-medium flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live Assistant
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Message History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30 dark:bg-zinc-900/10">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-200`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 shadow-sm text-xs md:text-sm ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-tr from-cyan-500 to-violet-600 text-white rounded-br-none'
                      : 'bg-white dark:bg-zinc-800 border dark:border-zinc-700/80 rounded-bl-none text-slate-800 dark:text-zinc-100'
                  }`}
                  style={
                    msg.role === 'user'
                      ? { boxShadow: '0 4px 12px rgba(139,92,246,0.15)' }
                      : undefined
                  }
                >
                  {renderMessageContent(msg.content)}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-zinc-800 border dark:border-zinc-700/80 rounded-2xl rounded-bl-none p-3.5 flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions (Rendered only if chat hasn't grown too long) */}
          {messages.length < 5 && (
            <div
              className="px-4 py-2 flex flex-wrap gap-1.5"
              style={{ borderTop: '1px solid var(--dash-border)' }}
            >
              {SUGGESTIONS.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(sug.query)}
                  className="text-[10px] md:text-xs px-2.5 py-1 rounded-full border transition-all duration-200 text-left hover:scale-[1.02] active:scale-95"
                  style={{
                    background: 'rgba(0,0,0,0.02)',
                    borderColor: 'var(--dash-border)',
                    color: 'var(--dash-text)',
                  }}
                >
                  {sug.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 flex items-center gap-2 bg-white dark:bg-zinc-850"
            style={{ borderTop: '1px solid var(--dash-border)' }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 px-3 py-2 text-xs md:text-sm bg-slate-50 dark:bg-zinc-800/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500/50 border border-zinc-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-100"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-xl flex items-center justify-center text-white transition-all disabled:opacity-50 hover:scale-105 active:scale-95 cursor-pointer shadow-md shadow-violet-500/10"
              style={{
                background: 'linear-gradient(135deg, var(--dash-cyan) 0%, var(--dash-violet) 100%)',
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {/* ── TOGGLE BUTTON (FAB) ── */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white cursor-pointer shadow-lg transition-all duration-300 hover:scale-108 active:scale-95 select-none"
        style={{
          background: 'linear-gradient(135deg, var(--dash-cyan) 0%, var(--dash-violet) 100%)',
          boxShadow: '0 8px 24px rgba(14,165,233,0.3)',
        }}
        title="Chat with AI Assistant"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
}
