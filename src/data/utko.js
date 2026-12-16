import { cellogen } from './cellogen.js';
import { email, github, linkedin, projects } from './portfolio.js';

// Shared by the model prompt, suggested questions and local portfolio search.
export const topics = {
  designs: ['Which products did he design at Cellogen?', /vcurx|car atlas|cellogen erp|biotech|gene therapy|cellogen.*project|design.*cellogen/, 'His Cellogen design portfolio includes ' + cellogen.map(p => p.name + (p.url ? '' : ' (coming soon)')).join(', ') + '. Select Cellogen on the timeline to explore them.'],
  intro: ['Who is Utkarsh?', /who is utkarsh|about (him|utkarsh)|introduce|kaun|summary|overview|tell me about yourself/, 'Utkarsh Singh is an AI engineer based in Greater Noida. He builds medical AI at Cellogen Therapeutics and previously worked on backend systems for food delivery and events. Want to explore his AI work or his backend experience?'],
  hire: ['Why hire him?', /hire|good fit|strength|why utkarsh|stand out|recruit/, 'He can take a model from retrieval experiments to a working API. At Cellogen he built separate search pipelines for three audiences and deployed inference on GPUs. His earlier work on database performance helps when those systems need to scale.'],
  medical: ['What did he build at Cellogen?', /cellogen|car[ -]?t\b|medical|biomed|current|currently|abhi|kaam|what does he do/, 'At Cellogen Therapeutics in Noida, Utkarsh has worked as an AI Engineer since March 2026. He built a CAR-T therapy platform where patients, clinicians and researchers each get their own search pipeline and prompts.'],
  architecture: ['How does the medical pipeline work?', /pipeline|architecture|medcpt|biomistral|how does it work/, 'MedCPT and FAISS retrieve relevant biomedical evidence. A fine-tuned BioMistral-7B extracts facts before a language model writes the answer. The system also has automatic model fallbacks.'],
  results: ['What impact did it have?', /impact|result|metric|improv|accuracy|users/, 'The CAR-T platform serves over 100 active users. On the team’s clinical evaluation set, the pipeline reduced unsupported answers by about 35%. That figure measures answer grounding, not patient outcomes.'],
  projects: ['Show me his projects', /projects?|portfolio|built|banaya/, 'His featured work includes a CAR-T platform, a RAG evaluation service and an e-commerce backend. His résumé also covers an agent with memory, a code execution agent and a model serving platform. Which one interests you?'],
  memory: ['How does his RAG agent use memory?', /memory|crag|neo4j|agentic|multi-hop|self.correct/, 'His self-corrective RAG agent uses LangGraph and a Neo4j graph to connect facts across documents. It scores relevance and uses vector stores and Redis to remember prior interactions and preferences.'],
  code: ['How does the code agent work?', /code agent|execution|github trigger|sandbox|multi.agent|react framework|debug/, 'A GitHub trigger starts a LangGraph workflow that investigates issues and tests fixes in Docker. Tool validation helps prevent runaway loops. A person reviews the pull request before it moves forward.'],
  serving: ['How does he serve models?', /serv(e|ing) models|model serving|qlora|fine.tun|lora|vllm|gpu|deploy|unsloth/, 'He fine-tuned Llama-3.1-8B and Mistral-7B with QLoRA and Unsloth. For inference he used vLLM, PagedAttention and AWQ 4-bit quantization, with DeepEval tests to track quality.'],
  evaluation: ['How does he evaluate RAG?', /evaluat|ragas|observability|langsmith|citation/, 'His evaluation service combines keyword and vector search with reranking. Ragas checks faithfulness, context precision and answer relevance on each commit. LangSmith traces help pinpoint retrieval errors.'],
  rag: ['What is RAG?', /\brag\b|retrieval|vector search/, 'Retrieval-augmented generation searches documents before a model answers. In Utkarsh’s biomedical search project, readers can check citations against the evidence.'],
  commerce: ['How fast is the e-commerce backend?', /commerce|rabbitmq|payments|microservice/, projects[2].summary + ' RabbitMQ connects them. Redis caching and PostgreSQL connection pooling kept p95 read latency under 100 ms.'],
  backend: ['What is his backend experience?', /backend|smoochbox|mindnerves|postgis|restaurant/, 'At MindNerves in Pune (Jan–May 2025), Utkarsh improved SmoochBox restaurant search with PostGIS and Redis GEO. He also tuned PostgreSQL indexes and introduced multi-level caching. Before that he worked on event APIs at North Shore.'],
  events: ['What did he do at North Shore?', /north shore|events?|mongo/, 'At North Shore Technologies in Noida (May 2024–Jan 2025), he improved Node.js and MongoDB event APIs with compound indexes, cursor pagination and caching.'],
  experience: ['Walk me through his experience', /experience|career|work history|companies|worked|journey/, 'He started at North Shore Technologies in May 2024, joined MindNerves in January 2025 and moved into AI engineering at Cellogen in March 2026. His work spans API performance, retrieval and GPU inference.'],
  skills: ['What’s his tech stack?', /skills?|stack|tools|languages?|python|framework|technolog|aws|cloud|database/, 'He works with Python, TypeScript, JavaScript, C++ and SQL. For AI he uses PyTorch, LangChain, LangGraph and Hugging Face. His backend stack includes FastAPI, Flask, Node.js, PostgreSQL, Redis, Docker and AWS.'],
  education: ['Where did he study?', /educat|college|university|degree|study|studied|b\.?tech|padhai/, 'He earned a B.Tech in Information Technology at Babu Banarasi Das Northern India Institute of Technology in Lucknow, July 2020 to June 2024.'],
  location: ['Where is he based?', /based|location|where.*live|kaha|city|noida/, 'He’s based in Greater Noida, India, and works in Noida.'],
  availability: ['Is he open to roles?', /open to|availab|job|opportunit|looking for|hiring/, 'His portfolio lists interest in AI/ML Engineer roles. For current availability, send a role description to ' + email + '.'],
  terms: ['What’s his notice period?', /salary|ctc|notice|remote|relocat|join|freelance|compensation|start date/, 'I don’t have confirmed details on that. Utkarsh can discuss timing, compensation and work arrangements directly at ' + email + '.'],
  resume: ['Can I see his résumé?', /résumé|resume|\bcv\b|download/, 'Yes. Use the Résumé link below to open his PDF with experience, education and technical projects.'],
  github: ['Where is his GitHub?', /github|source code|repositories/, 'Here’s his GitHub profile. The Cellogen platform code is private. ' + github],
  linkedin: ['Find him on LinkedIn', /linkedin/, linkedin],
  contact: ['How can I contact him?', /contact|reach|email|mail|phone|number|whatsapp|connect|interview|talk to/, 'Email Utkarsh at ' + email + ' or connect on LinkedIn. If you’re hiring, include the role and the problem your team is solving.'],
  bot: ['Who are you?', /who are you|your name|utko|tum kaun|real person/, 'I’m UTKO, Utkarsh’s AI portfolio guide. I can explain his work or help you reach him directly.'],
};
const next = {
  intro: ['experience','projects','skills'], hire: ['results','availability','contact'],
  medical: ['designs','architecture','results','evaluation'], architecture: ['results','serving','evaluation'],
  projects: ['medical','memory','code','serving','commerce','evaluation'],
  memory: ['evaluation','code','serving'], code: ['memory','serving','github'],
  backend: ['events','commerce','skills'], experience: ['medical','backend','education'],
  rag: ['memory','medical','evaluation'], skills: ['serving','backend','education'],
  availability: ['contact','resume','linkedin'],
};
export function topicFor(text) {
  const q = text.toLowerCase().trim();
  if (/salary|notice period|ctc|compensation|relocat|remote/i.test(q)) return 'terms';
  if (/who are you|your name|tum kaun/i.test(q)) return 'bot';
  return Object.keys(topics).find(k => topics[k][0].toLowerCase() === q)
    || Object.keys(topics).find(k => topics[k][1].test(q));
}
export function suggestions(topic) {
  return (next[topic] || (topic ? ['projects','contact','resume'] : ['intro','hire','medical','projects','skills','availability']))
    .filter(k => k !== topic).map(k => topics[k][0]);
}
export function localAnswer(question, previous) {
  const q = question.toLowerCase().trim();
  if (/^(hi|hello|hey|namaste|hii+)\b[!. ]*$/.test(q)) return 'Hey! Want a quick intro to Utkarsh or a walkthrough of a project?';
  if (/^(thanks|thank you|shukriya)/.test(q)) return 'You’re welcome! His résumé and contact links are right below.';
  const key = topicFor(question);
  if (previous && /^(tell me more|more|go on|how does it work|aur batao|explain that)/.test(q)) {
    return topics[next[previous]?.[0] || 'projects'][2];
  }
  return topics[key]?.[2] || 'I couldn’t match that to a saved answer. Try a question below, or ask Utkarsh directly at ' + email + '.';
}
