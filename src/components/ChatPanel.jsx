import { useEffect, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { FiArrowUp, FiMic, FiRefreshCw, FiSquare, FiVolume2, FiX } from 'react-icons/fi';
import { email, github, linkedin, resume } from '../data/portfolio';
import { localAnswer, suggestions, topicFor } from '../data/utko';
import Utko from './Utko';

const transport = new DefaultChatTransport({ api: '/api/chat' });
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const textOf = message => message.parts.filter(p => p.type === 'text').map(p => p.text).join('');

export default function ChatPanel({ open, onClose }) {
  const { messages, sendMessage, status, error, clearError, setMessages, stop } = useChat({ transport });
  const [input, setInput] = useState('');
  const [voice, setVoice] = useState('');
  const [speaking, setSpeaking] = useState(null);
  const [saved, setSaved] = useState(false);
  const dialog = useRef(null);
  const field = useRef(null);
  const log = useRef(null);
  const mic = useRef(null);
  const busy = status === 'submitted' || status === 'streaming';
  const questions = messages.filter(m => m.role === 'user').map(textOf);
  const previous = questions.slice(0,-1).reverse().map(topicFor).find(Boolean);
  const topic = topicFor(questions.at(-1) || '') || previous;

  useEffect(() => {
    if (!open) return;
    const panel = dialog.current;
    panel.showModal();
    if (matchMedia('(pointer: fine)').matches) field.current.focus();
    return () => {
      mic.current?.abort();
      window.speechSynthesis?.cancel();
      panel.close();
    };
  }, [open]);

  useEffect(() => {
    if (!error) return;
    const last = messages.at(-1);
    if (last?.role === 'user') {
      const text = localAnswer(textOf(last), previous);
      setMessages([...messages, { id: last.id + '-saved', role: 'assistant', parts: [{ type: 'text', text }], metadata: { saved: true } }]);
    }
    setSaved(true);
    clearError();
  }, [error, messages, previous, setMessages, clearError]);

  useEffect(() => {
    if (open) log.current.scrollTop = log.current.scrollHeight;
  }, [open, messages, status]);

  function send(text) {
    if (!text.trim() || busy) return;
    mic.current?.abort();
    window.speechSynthesis?.cancel();
    setSpeaking(null);
    setVoice('');
    setSaved(false);
    sendMessage({ text: text.trim() });
    setInput('');
    if (matchMedia('(pointer: fine)').matches) field.current.focus();
  }

  function dictate() {
    if (mic.current) return mic.current.stop();
    const recorder = new Recognition();
    mic.current = recorder;
    recorder.lang = navigator.language;
    recorder.onresult = e => setInput(e.results[0][0].transcript.slice(0,600));
    recorder.onerror = e => setVoice(e.error === 'aborted' ? '' : 'Mic unavailable. Type your question instead.');
    recorder.onend = () => {
      mic.current = null;
      setVoice(v => v === 'Listening…' ? '' : v);
    };
    setVoice('Listening…');
    recorder.start();
  }

  function read(message) {
    window.speechSynthesis.cancel();
    if (speaking === message.id) return setSpeaking(null);
    const utterance = new SpeechSynthesisUtterance(textOf(message));
    utterance.onend = utterance.onerror = () => setSpeaking(id => id === message.id ? null : id);
    setSpeaking(message.id);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <dialog ref={dialog} className="utko-panel" aria-labelledby="chat-title"
      onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === dialog.current) onClose(); }}>
      <div className="utko-shell">
        <header>
          <Utko busy={busy} />
          <div><h2 id="chat-title">UTKO</h2><small>Utkarsh’s AI guide</small></div>
          <button aria-label="New conversation" disabled={busy || !messages.length}
            onClick={() => { window.speechSynthesis?.cancel(); setMessages([]); setSaved(false); setInput(''); }}><FiRefreshCw /></button>
          <button aria-label="Close chat" onClick={onClose}><FiX /></button>
        </header>
        <div className="utko-log" ref={log} role="log" aria-label="Conversation">
          {!messages.length && <div className="utko-welcome"><Utko /><strong>What would you like to know?</strong></div>}
          <p className="utko-bubble">Hey, I’m UTKO! 👋<br/>I can walk you through Utkarsh’s work. Pick a question or ask me in English or Hinglish.</p>
          {messages.map(m => (
            <div key={m.id} className={'utko-bubble ' + m.role}>
              {m.metadata?.saved && <small>From the portfolio</small>}
              {textOf(m)}
              {m.role === 'assistant' && !busy && window.speechSynthesis &&
                <button aria-label={speaking === m.id ? 'Stop reading' : 'Read aloud'} onClick={() => read(m)}>
                  {speaking === m.id ? <FiSquare/> : <FiVolume2/>}
                </button>}
            </div>
          ))}
          {status === 'submitted' && <div className="utko-dots" role="status" aria-label="UTKO is typing"><i/><i/><i/></div>}
          {saved && <small>Live AI unavailable · Showing saved answers</small>}
          {!busy && <div className="utko-prompts">{suggestions(topic).map(q =>
            <button key={q} onClick={() => send(q)}>{q}</button>)}</div>}
        </div>
        <footer>
          {voice && <small role="status">{voice}</small>}
          <form onSubmit={e => { e.preventDefault(); send(input); }}>
            <input ref={field} value={input} onChange={e => setInput(e.target.value)} maxLength={600}
              placeholder="Ask about Utkarsh…" aria-label="Your question" />
            {Recognition && !busy && <button type="button" aria-label="Dictate question" aria-pressed={voice === 'Listening…'} onClick={dictate}><FiMic/></button>}
            {busy ? <button type="button" aria-label="Stop reply" onClick={stop}><FiSquare/></button>
              : <button aria-label="Send question" disabled={!input.trim()}><FiArrowUp/></button>}
          </form>
          <nav aria-label="Utkarsh’s links">
            <a href={resume} target="_blank" rel="noreferrer">Résumé ↗</a>
            <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={'mailto:' + email}>Email ↗</a>
          </nav>
        </footer>
      </div>
    </dialog>
  );
}
