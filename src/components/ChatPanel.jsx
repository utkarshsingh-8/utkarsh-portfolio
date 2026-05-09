import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

const SUGGESTED = [
  "What is Utkarsh building at Cellogen?",
  "What's RAG?",
  "What's his backend experience?",
  "Why should I hire him?",
];

const transport = new DefaultChatTransport({ api: '/api/chat' });

function getMessageText(m) {
  return (m.parts || [])
    .filter((p) => p.type === 'text')
    .map((p) => p.text)
    .join('');
}

export default function ChatPanel({ open, onClose }) {
  const { messages, sendMessage, status, error, clearError } = useChat({ transport });
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  const isLoading = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, status]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const send = (text) => {
    if (!text.trim() || isLoading) return;
    if (error) clearError();
    sendMessage({ text });
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 28 }}
            className="fixed z-50 inset-x-0 bottom-0 md:inset-auto md:right-6 md:bottom-6 md:top-auto md:w-[420px] md:max-h-[70vh] bg-white/85 dark:bg-zinc-900/85 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 rounded-t-2xl md:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Chat with Utkarsh's AI"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200/60 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-mono text-gray-600 dark:text-gray-300">ask-utkarsh</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close chat"
                className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-2xl leading-none px-2 -mr-2"
              >
                ×
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 max-h-[60vh] md:max-h-none">
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Ask anything about Utkarsh's work, projects, or experience.
                  </p>
                  <div className="grid gap-2">
                    {SUGGESTED.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => send(q)}
                        disabled={isLoading}
                        className="text-left text-sm px-3 py-2 rounded-lg border border-gray-200/60 dark:border-white/10 hover:border-emerald-400/60 hover:text-emerald-500 transition-colors disabled:opacity-50 dark:text-gray-200"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m) => {
                const text = getMessageText(m);
                const isUser = m.role === 'user';
                return (
                  <div key={m.id} className={isUser ? 'text-right' : 'text-left'}>
                    <div
                      className={`inline-block max-w-[85%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                        isUser
                          ? 'bg-emerald-600 text-white rounded-br-sm'
                          : 'bg-gray-100/80 dark:bg-zinc-800/80 text-gray-800 dark:text-gray-100 rounded-bl-sm whitespace-pre-wrap'
                      }`}
                    >
                      {text || (!isUser && isLoading && (
                        <span className="inline-block w-2 h-4 bg-emerald-400 animate-pulse align-middle" />
                      ))}
                    </div>
                  </div>
                );
              })}
              {error && (
                <div className="text-xs text-red-500 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                  {error.message || 'Something went wrong.'}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-gray-200/60 dark:border-white/10 p-3 flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything…"
                disabled={isLoading}
                className="flex-1 bg-transparent text-sm font-mono px-3 py-2 rounded-lg border border-gray-200/60 dark:border-white/10 focus:outline-none focus:border-emerald-400/60 disabled:opacity-60 dark:text-gray-100 placeholder-gray-400"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Send
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
