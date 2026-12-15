import { useEffect, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { FiArrowUpRight, FiChevronDown, FiX } from 'react-icons/fi';

const transport = new DefaultChatTransport({ api: '/api/chat' });

// Keep the offline answers separate from the AI conversation and its history.
const suggestions = [
  {
    question: "What is Utkarsh building at Cellogen?",
    answer: "Utkarsh builds a medical AI platform for CAR-T cell therapy. Patients, clinicians and researchers each have their own portal. The platform searches biomedical literature to ground its answers in evidence.",
  },
  {
    question: "What's RAG?",
    answer: "Retrieval-augmented generation (RAG) searches relevant documents before a language model writes an answer. In Utkarsh’s work, that gives the model biomedical evidence to draw on and lets readers check the sources.",
  },
  {
    question: "What's his backend experience?",
    answer: "At MindNerves, Utkarsh built restaurant search, checkout and order tracking for a delivery app. At North Shore Technologies, he built Node.js and MongoDB services for event listings and ticketing.",
  },
  {
    question: "Why should I hire him?",
    answer: "Utkarsh has shipped both AI models and the services that run them. His work spans retrieval, fine-tuning, evaluation and GPU deployment. At Cellogen, his team’s pipeline reduced unsupported answers by about 35% on a clinical evaluation set.",
  },
];

function messageText(message) {
  return message.parts.filter(part => part.type === 'text').map(part => part.text).join('');
}

function SavedAnswers({ selected }) {
  return (
    <div className="space-y-3 text-sm">
      <p role="status" className="text-ink-muted">
        Live chat is unavailable. Try again later or{' '}
        <a className="text-ink underline underline-offset-4" href="mailto:utkarshsingh4345@gmail.com">email Utkarsh</a>.
      </p>
      <h3 className="font-semibold">Saved answers from the portfolio</h3>
      <div className="divide-y divide-hairline/15">
        {suggestions.map(({ question, answer }) => (
          <details key={question} name="saved-answers" open={selected === question} className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-2 py-3 font-medium">
              {question}
              <FiChevronDown aria-hidden="true" className="shrink-0 group-open:rotate-180" />
            </summary>
            <p className="pb-4 leading-relaxed text-ink-muted">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function ChatPanel({ open, onClose }) {
  const { messages, sendMessage, status, error, clearError } = useChat({ transport });
  const [input, setInput] = useState('');
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const isLoading = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    dialog.showModal();
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current.focus();
    return () => {
      dialog.close();
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open || !messages.length) return;
    const log = scrollRef.current;
    // On small screens keep the start of the fallback in view.
    log.scrollTop = error ? log.lastElementChild.offsetTop : log.scrollHeight;
  }, [open, messages, status, error]);

  function send(text) {
    if (!text.trim() || isLoading) return;
    if (error) clearError();
    sendMessage({ text: text.trim() });
    setInput('');
    inputRef.current.focus({ preventScroll: true });
  }

  const lastQuestion = messages.findLast(message => message.role === 'user');

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="chat-title"
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-none w-full max-w-none overflow-hidden rounded-t-3xl border border-hairline/15 bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm md:bottom-6 md:left-auto md:right-6 md:w-[420px] md:rounded-3xl"
    >
      <div className="flex max-h-[94dvh] flex-col md:max-h-[min(75dvh,680px)]">
        <header className="flex shrink-0 items-center gap-3 border-b border-hairline/15 px-5 py-4">
          <span aria-hidden="true" className="chat-portrait h-11 w-11 rounded-full" />
          <h2 id="chat-title" className="flex-1 text-lg font-semibold tracking-tight">Ask Utkarsh’s AI</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="grid h-11 w-11 place-items-center rounded-full border border-hairline/20 transition-colors hover:border-accent hover:bg-accent"
          >
            <FiX size={20} aria-hidden="true" />
          </button>
        </header>

        <div ref={scrollRef} className="relative min-h-0 space-y-4 overflow-y-auto overscroll-contain p-5">
          {!messages.length && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-ink-muted">
                Ask about Utkarsh’s work, projects or experience.
              </p>
              <div className="grid gap-2">
                {suggestions.map(({ question }) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => send(question)}
                    disabled={isLoading}
                    className="flex items-center justify-between gap-3 rounded-xl border border-hairline/20 px-4 py-3 text-left text-sm font-medium transition-colors hover:border-accent hover:bg-accent/10"
                  >
                    {question}
                    <FiArrowUpRight aria-hidden="true" className="shrink-0 text-accent" size={18} />
                  </button>
                ))}
              </div>
            </div>
          )}
          <div role="log" aria-label="Conversation" className="space-y-3 empty:hidden">
            {messages.map(message => {
              const text = messageText(message);
              if (!text) return null;
              const isUser = message.role === 'user';
              return (
                <p
                  key={message.id}
                  className={`w-fit max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere] ${
                    isUser ? 'ml-auto rounded-br-sm bg-ink text-surface' : 'rounded-bl-sm bg-hairline/5'
                  }`}
                >
                  <span className="sr-only">{isUser ? 'You' : 'Assistant'}: </span>
                  {text}
                </p>
              );
            })}
            {status === 'submitted' && <p className="text-sm text-ink-muted">Thinking…</p>}
          </div>
          {error && <SavedAnswers selected={lastQuestion && messageText(lastQuestion)} />}
        </div>

        <form
          onSubmit={event => {
            event.preventDefault();
            send(input);
          }}
          className="flex shrink-0 gap-2 border-t border-hairline/15 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={event => setInput(event.target.value)}
            aria-label="Your question"
            placeholder="Ask anything…"
            className="field min-w-0 flex-1 text-base"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="btn-primary shrink-0 px-5 py-3 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </dialog>
  );
}
