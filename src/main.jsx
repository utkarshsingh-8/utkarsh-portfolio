import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import Portfolio from './components/Utkarsh_Singh_Portfolio'

if (typeof window !== 'undefined') {
  const banner = `
██╗   ██╗████████╗██╗  ██╗ █████╗ ██████╗ ███████╗██╗  ██╗
██║   ██║╚══██╔══╝██║ ██╔╝██╔══██╗██╔══██╗██╔════╝██║  ██║
██║   ██║   ██║   █████╔╝ ███████║██████╔╝███████╗███████║
██║   ██║   ██║   ██╔═██╗ ██╔══██║██╔══██╗╚════██║██╔══██║
╚██████╔╝   ██║   ██║  ██╗██║  ██║██║  ██║███████║██║  ██║
 ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
`;
  console.log(
    `%c${banner}%c
AI Engineer · Cellogen Therapeutics
Production GenAI — RAG, LoRA fine-tuning, biomedical LLMs.

%cFound your way to the console? Nice.
%cutkarshsingh4345@gmail.com
github.com/utkarshsingh-8
linkedin.com/in/utkarsh-singh80

%cBuilt with React · Vite · Tailwind · framer-motion · Three.js · Vercel Edge · Groq.`,
    'color:#8b5cf6; font-weight:bold; line-height:1.1;',
    'color:#9ca3af; font-family:monospace;',
    'color:#a78bfa; font-weight:bold;',
    'color:#6b7280; font-family:monospace;',
    'color:#475569; font-style:italic;'
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
)
