export const email = 'utkarshsingh4345@gmail.com';
export const github = 'https://github.com/utkarshsingh-8';
export const linkedin = 'https://www.linkedin.com/in/utkarsh-singh80';
export const resume = '/Utkarsh_Singh.pdf';

export const projects = [
  {
    title: 'CAR-T AI platform',
    category: 'Medical AI',
    cover: '/cellogen.webp',
    glow: '#9955fa',
    summary: 'A medical search and Q&A platform for patients, clinicians and researchers working with CAR-T cell therapy.',
    details: [
      'Different readers need different sources. I built separate search indexes and model configurations for each of the three portals at Cellogen Therapeutics.',
      'The system retrieves evidence with MedCPT and FAISS, extracts relevant facts with a fine-tuned BioMistral model, then writes a response. On our clinical evaluation set, the new pipeline reduced ungrounded answers by about 35%.',
      'The platform serves more than 100 active users. The code is private, but I can walk you through the architecture.',
    ],
    tools: ['Python', 'PyTorch', 'FAISS', 'LoRA', 'BioMistral', 'Flask', 'Redis'],
    link: 'mailto:' + email + '?subject=CAR-T%20platform%20architecture',
    action: 'Ask about the architecture',
  },
  {
    title: 'RAG evaluation service',
    category: 'Search & retrieval',
    cover: '/retrieval.webp',
    glow: '#298cff',
    summary: 'A search service that measures how well AI answers match the evidence in a public biomedical collection.',
    details: [
      'I combined keyword and vector search with a reranker. A streaming FastAPI endpoint returns answers alongside citations so readers can inspect the sources.',
      'Every commit runs Ragas checks for faithfulness, context precision and answer relevance. LangSmith traces show where retrieval went wrong, and a Redis cache speeds up repeat questions.',
    ],
    tools: ['FastAPI', 'FAISS', 'BM25', 'Ragas', 'LangSmith', 'Redis', 'Docker'],
    link: github,
    action: 'Visit my GitHub',
  },
  {
    title: 'E-commerce microservices',
    category: 'Backend engineering',
    cover: '/commerce.webp',
    glow: '#ff822c',
    summary: 'Four independent services that handle products, carts, orders and payments for an online store.',
    details: [
      'I connected the services through RabbitMQ. Failed messages go to dead-letter queues so they can be inspected and processed again.',
      'Postgres connection pooling and Redis caching kept the 95th percentile of read times below 100 milliseconds. Each service checks roles from signed access tokens.',
    ],
    tools: ['Node.js', 'Express', 'PostgreSQL', 'RabbitMQ', 'Redis', 'Docker', 'AWS ECS'],
    link: github,
    action: 'Visit my GitHub',
  },
];

export const experience = [
  {
    company: 'Cellogen Therapeutics',
    role: 'AI Engineer',
    period: 'Mar 2026 – Present',
    location: 'Noida',
    description: 'I build medical AI tools for CAR-T therapy. I fine-tuned BioMistral on roughly 2,000 curated examples, which improved domain accuracy by about 25% on a held-out clinical Q&A set. I also deployed GPU inference and built the retrieval systems for three user groups.',
  },
  {
    company: 'Independent study',
    role: 'AI & machine learning',
    period: 'May 2025 – Feb 2026',
    location: 'Remote',
    description: 'During a planned career break, I studied language model fine-tuning, retrieval-augmented generation and model evaluation through hands-on projects.',
  },
  {
    company: 'MindNerves Technology',
    role: 'Software Engineer',
    period: 'Jan 2025 – May 2025',
    location: 'Pune',
    description: 'I built restaurant discovery, checkout and live order tracking for SmoochBox. PostGIS and Redis GEO brought nearby restaurant searches down from about 420 ms to 180 ms.',
  },
  {
    company: 'North Shore Technologies',
    role: 'Consultant & Software Engineer',
    period: 'May 2024 – Jan 2025',
    location: 'Noida',
    description: 'I built listing, ticketing and venue APIs for an event discovery platform in the US. Query changes, compound indexes and pagination reduced response times by 40%.',
  },
];

export const skills = [
  ['AI & retrieval', 'RAG, LoRA, PEFT, PyTorch, Transformers, FAISS, BM25, Ragas, LangSmith'],
  ['Backend & data', 'Python, TypeScript, FastAPI, Flask, Node.js, RabbitMQ, PostgreSQL, MongoDB, Redis'],
  ['Infrastructure', 'AWS, Docker, GitHub Actions, CUDA, Vercel'],
];
