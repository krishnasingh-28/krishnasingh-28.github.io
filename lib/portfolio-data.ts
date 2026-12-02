export const profile = {
  name: 'Krishna Singh',
  role: 'AI Systems Engineer',
  tagline: 'Production AI • LLM Engineering • Intelligent Systems • Visual Computing • Automating Workflows',
  email: 'krishnasingh8404@gmail.com',
  github: 'https://github.com/krishnasingh-28',
  linkedin: 'https://www.linkedin.com/in/krishna-singh28/',
  resume: 'https://drive.google.com/file/d/1AyixUm5kzOQe6OSbOQGgWB8pQ0CA5zmB/view?usp=sharing',
  // Web3Forms access key — public by design, it can only deliver to the inbox it was issued for
  web3formsKey: '4397fc0b-feb2-4c82-8c0f-f04afb69208c',
  summary:
    'I architect and ship production-grade AI systems — from retrieval pipelines and reasoning engines to autonomous agents and streaming backends. I care about the boring parts that make AI reliable: latency budgets, evaluation, observability, and clean system design.',
}

export const loaderModules = [
  { label: 'Retrieval Engine', key: 'retrieval' },
  { label: 'Reasoning Engine', key: 'reasoning' },
  { label: 'Agent Runtime', key: 'agents' },
  { label: 'Memory', key: 'memory' },
  { label: 'Deployment', key: 'deploy' },
]

export const stats = [
  { value: 1.5, suffix: '+', label: 'Years of Experience' },
  { value: 6, suffix: '+', label: 'Production AI Systems' },
  { value: 8, suffix: '+', label: 'Projects Built' },
  { value: 3, suffix: '', label: 'AI Domains' },
  { value: 3, suffix: '+', label: 'Clients Served' },
  { value: 4, suffix: '', label: 'Architectures Designed' },
]

export const experiences = [
  {
    company: 'Kaay Labs',
    role: 'Gen AI Engineer',
    period: 'August 2026 — Present',
    context: 'Generative AI & Intelligent Automation',
    summary:
      'Engineering production-ready generative AI systems, agentic workflows, and retrieval-backed applications that turn complex business processes into reliable software.',
    highlights: [
      'Designed and shipped LLM-powered applications with structured tool use, retrieval, and evaluation workflows.',
      'Built scalable Python and FastAPI services for agent orchestration, streaming responses, and production integrations.',
      'Improved reliability through observability, prompt and model evaluation, and practical guardrails for enterprise AI.',
    ],
    stack: ['Generative AI', 'LLMs', 'AI Agents', 'RAG', 'Python', 'FastAPI'],
    diagram: 'rag',
  },
  {
    company: 'FundsApp Wealth Technologies',
    role: 'Associate AI/ML Engineer',
    period: 'February 2026 — July 2026',
    context: 'Financial AI Platform',
    summary:
      'Built the AI backbone of a wealth-tech platform — LLM-ready services, real-time data pipelines, and intelligent financial workflows serving live portfolios.',
    highlights: [
      'Designed a FastAPI + PostgreSQL backend engineered for LLM augmentation and low-latency inference.',
      'Implemented real-time market and portfolio pipelines feeding downstream AI reasoning.',
      'Shipped AI workflows for financial insight generation, risk flags, and advisory drafting.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'LLMs', 'Real-time Pipelines', 'AI Workflows'],
    diagram: 'financial',
  },
  {
    company: 'doodleblue Innovations',
    role: 'Trainee AI Engineer',
    period: 'July 2025 — January 2026',
    context: 'Conversational & CRM AI',
    summary:
      'Delivered conversational AI and retrieval systems: intent classification, CRM automation, Gemini-powered RAG, and AI voice calling on a streaming backend.',
    highlights: [
      'Built intent classification and CRM AI automating customer operations.',
      'Engineered a Gemini RAG system for grounded, source-cited answers.',
      'Integrated Vonage AI calling with a streaming backend for real-time voice agents.',
    ],
    stack: ['Intent Classification', 'CRM AI', 'Gemini RAG', 'Vonage AI', 'Streaming Backend'],
    diagram: 'rag',
  },
  {
    company: 'DB4 Cloud Technology Private Ltd',
    role: 'Data Analyst Intern',
    period: 'April 2025 — June 2025',
    context: 'Analytics & Business Intelligence',
    summary:
      'Turned raw operational data into decisions through analytics pipelines, visualization layers, and business intelligence tooling.',
    highlights: [
      'Built data analytics pipelines and warehousing for BI workloads.',
      'Created visualization dashboards surfacing operational KPIs.',
      'Delivered business intelligence reporting for decision-makers.',
    ],
    stack: ['Data Analytics', 'Visualization', 'Business Intelligence', 'SQL', 'ETL'],
    diagram: 'analytics',
  },
]

export const skillGraph = {
  nodes: [
    { id: 'python', label: 'Python', group: 'core', x: 50, y: 12, mx: 50, my: 6 },
    { id: 'fastapi', label: 'FastAPI', group: 'backend', x: 24, y: 32, mx: 20, my: 17 },
    { id: 'postgres', label: 'PostgreSQL', group: 'backend', x: 76, y: 32, mx: 80, my: 17 },
    { id: 'langchain', label: 'LangChain', group: 'ai', x: 14, y: 56, mx: 20, my: 39 },
    { id: 'llms', label: 'LLMs', group: 'ai', x: 50, y: 44, mx: 50, my: 17 },
    { id: 'rag', label: 'RAG', group: 'ai', x: 40, y: 70, mx: 20, my: 50 },
    { id: 'agents', label: 'AI Agents', group: 'ai', x: 68, y: 58, mx: 80, my: 39 },
    { id: 'langgraph', label: 'LangGraph', group: 'ai', x: 48, y: 62, mx: 50, my: 39 },
    { id: 'langsmith', label: 'LangSmith', group: 'ops', x: 30, y: 44, mx: 50, my: 28 },
    { id: 'vectordb', label: 'Vector DB', group: 'backend', x: 88, y: 60, mx: 80, my: 50 },
    { id: 'mongodb', label: 'MongoDB', group: 'backend', x: 90, y: 44, mx: 80, my: 28 },
    { id: 'cv', label: 'Computer Vision', group: 'ai', x: 18, y: 82, mx: 50, my: 61 },
    { id: 'opencv', label: 'OpenCV', group: 'ai', x: 8, y: 92, mx: 20, my: 72 },
    { id: 'yolo', label: 'YOLO', group: 'ai', x: 24, y: 94, mx: 80, my: 72 },
    { id: 'pytorch', label: 'PyTorch', group: 'ai', x: 40, y: 88, mx: 50, my: 72 },
    { id: 'mediapipe', label: 'MediaPipe', group: 'ai', x: 52, y: 96, mx: 20, my: 83 },
    { id: 'mcp', label: 'MCP', group: 'ai', x: 64, y: 76, mx: 50, my: 50 },
    { id: 'postman', label: 'Postman', group: 'ops', x: 10, y: 34, mx: 20, my: 28 },
    { id: 'aws', label: 'AWS', group: 'ops', x: 64, y: 96, mx: 35, my: 94 },
    { id: 'gcp', label: 'GCP', group: 'ops', x: 76, y: 92, mx: 65, my: 94 },
    { id: 'deploy', label: 'Deployment', group: 'ops', x: 53, y: 84, mx: 50, my: 83 },
    { id: 'docker', label: 'Docker', group: 'ops', x: 88, y: 82, mx: 80, my: 83 },
  ],
  edges: [
    ['python', 'fastapi'],
    ['python', 'llms'],
    ['python', 'cv'],
    ['cv', 'opencv'],
    ['cv', 'yolo'],
    ['cv', 'pytorch'],
    ['cv', 'mediapipe'],
    ['fastapi', 'postgres'],
    ['fastapi', 'mongodb'],
    ['fastapi', 'rag'],
    ['postgres', 'mongodb'],
    ['llms', 'langchain'],
    ['llms', 'rag'],
    ['llms', 'agents'],
    ['llms', 'langsmith'],
    ['rag', 'vectordb'],
    ['agents', 'vectordb'],
    ['agents', 'langgraph'],
    ['langchain', 'langgraph'],
    ['langchain', 'langsmith'],
    ['langgraph', 'llms'],
    ['fastapi', 'deploy'],
    ['deploy', 'docker'],
    ['langchain', 'agents'],
    ['agents', 'mcp'],
    ['langgraph', 'mcp'],
    ['fastapi', 'postman'],
    ['postman', 'langsmith'],
    ['deploy', 'aws'],
    ['deploy', 'gcp'],
  ] as [string, string][],
}

export const projects = [
  {
    title: 'AirPad',
    repo: 'https://github.com/krishnasingh-28/Air-Pad',
    tag: 'Computer Vision',
    blurb:
      'A finger-drawn scratch pad: write and draw in the air with your index finger, tracked live from a webcam using MediaPipe hand landmarks.',
    challenge:
      'Make air-writing feel smooth and responsive on a laptop CPU, despite noisy hand tracking, 30 Hz samples, and accidental strokes when the pose changes.',
    architecture:
      'A threaded camera reader feeds the newest frame to a MediaPipe HandLandmarker worker (with a square-tile fallback for small hands); gestures are classified and debounced, the fingertip is smoothed with a One Euro filter, and strokes are fitted with Catmull-Rom splines and composited incrementally over the live view or a clean board.',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'NumPy', 'One Euro Filter', 'pytest'],
    decisions: [
      'Pipelined threads (camera, tracking, rendering) that only process the newest frame, keeping latency low with no queue build-up.',
      'Incremental ink rendering with dirty-rect compositing, so per-frame cost stays constant however long a stroke gets.',
      'Gesture-based pen control (draw, move, erase) with hysteresis and dwell-to-press toolbar buttons, so no mouse or keyboard is needed.',
    ],
    results: [
      '~30 FPS live with ~44 ms capture-to-display latency, measured on a throttled laptop on battery',
      'Resting fingertip jitter reduced from 2.0 to 0.64 px with the One Euro filter',
      '170-test suite covering gestures, canvas, UI flows, and real MediaPipe inference',
    ],
    lessons:
      'Perceived quality in real-time vision comes from the pipeline around the model: filtering, debouncing, and latency control matter as much as the tracker itself.',
    flow: 'airpad',
  },
  {
    title: 'Gemini RAG Engine',
    repo: 'https://github.com/krishnasingh-28/Gemini-RAG-Engine',
    tag: 'Retrieval-Augmented Generation',
    blurb:
      'A grounded question-answering engine with source-cited responses, built on Google’s managed File Search and Gemini 2.5 Flash.',
    challenge:
      'Deliver trustworthy answers over private documents without hallucination.',
    architecture:
      'A FastAPI backend ingests PDF/TXT/CSV files into a Google File Search Store (managed chunking, embedding, and vector storage); chat queries retrieve through File Search and Gemini 2.5 Flash generates an answer with source citations.',
    stack: ['Python', 'FastAPI', 'Gemini 2.5 Flash', 'Google File Search', 'google-genai SDK'],
    decisions: [
      'Managed File Search for ingestion and retrieval instead of running my own vector DB.',
      'API-first design (/upload-docs, /chat) so any web or mobile client can reuse it.',
      'Source citations returned with every answer to keep it grounded and auditable.',
    ],
    results: [
      'Grounded answers with verifiable sources',
      'Multi-file ingestion (PDF, TXT, CSV) in one call',
      'Reusable API backend with no retrieval infrastructure to maintain',
    ],
    lessons:
      'Retrieval quality — not the model — is usually the ceiling. A managed retrieval layer gets you moving fast; evaluate it before layering on custom tuning.',
    flow: 'rag',
  },
  {
    title: 'AI Conversational Chatbot',
    repo: 'https://github.com/krishnasingh-28/chatbot',
    tag: 'Agents & Streaming',
    blurb:
      'A multi-turn conversational agent with intent routing, tool use, and real-time voice via streaming backend.',
    challenge:
      'Handle real-time, multi-turn conversations with memory, tool calls, and voice — reliably and at low latency.',
    architecture:
      'Intent classifier routes to skills; an agent loop calls tools and knowledge retrieval; responses stream token-by-token and to a voice pipeline (Vonage) for live calls.',
    stack: ['Python', 'FastAPI', 'LLMs', 'Vonage AI', 'WebSockets', 'Redis'],
    decisions: [
      'Intent classification front-door to keep the agent focused and cheap.',
      'Streaming backend for natural, interruptible conversations.',
      'Short-term memory in Redis for fast multi-turn context.',
    ],
    results: [
      'Real-time voice + text conversations',
      'Reliable tool-calling agent loop',
      'Automated CRM interactions',
    ],
    lessons:
      'Guardrails and a tight tool schema matter more than clever prompts for production agents.',
    flow: 'agent',
  },
  {
    title: 'MCP CRM Chatbot',
    repo: 'https://github.com/krishnasingh-28/mcp-crm-chatbot',
    tag: 'MCP & CRM Automation',
    blurb:
      'An MCP-powered conversational CRM assistant that turns natural-language requests into safe, actionable customer and pipeline workflows.',
    challenge:
      'Give teams a conversational interface for CRM work without sacrificing tool safety, structured actions, or traceability.',
    architecture:
      'A chat request is routed through the agent, validated against MCP tool schemas, executed against CRM capabilities, and returned as a concise streamed response with action context.',
    stack: ['Python', 'LLMs', 'MCP', 'AI Agents', 'CRM Automation', 'FastAPI'],
    decisions: [
      'MCP tool contracts keep CRM actions discoverable, typed, and permission-aware.',
      'Agent routing separates read-only context gathering from state-changing operations.',
      'Structured responses make every action easier to review and audit.',
    ],
    results: [
      'Natural-language CRM operations',
      'Reusable MCP tool layer',
      'Safer agent-driven automation',
    ],
    lessons:
      'Tool boundaries and explicit action schemas are the foundation of dependable business agents.',
    flow: 'crm',
  },
  {
    title: 'AI Interview Platform',
    repo: 'https://github.com/krishnasingh-28/ai-interview-platform',
    tag: 'AI Assessment Platform',
    blurb:
      'An intelligent interview platform that combines structured candidate sessions, AI-generated questions, and automated feedback.',
    challenge:
      'Create a consistent, engaging interview experience that produces useful evaluation signals without replacing human judgment.',
    architecture:
      'Candidate and role context feed an interview orchestrator, which generates questions, captures responses, evaluates competencies, and presents structured feedback for review.',
    stack: ['TypeScript', 'LLMs', 'AI Evaluation', 'Interview Workflows', 'Streaming UI'],
    decisions: [
      'Role-aware question generation keeps interviews relevant to the target competencies.',
      'Structured evaluation criteria make model feedback consistent and reviewable.',
      'A staged workflow separates interview flow, scoring, and presentation concerns.',
    ],
    results: [
      'Consistent AI-assisted interviews',
      'Structured candidate feedback',
      'Reusable evaluation workflow',
    ],
    lessons:
      'AI assessment works best as an evidence-gathering layer that supports thoughtful human decisions.',
    flow: 'interview',
  },
  {
    title: 'Face Recognition System',
    repo: 'https://github.com/krishnasingh-28/Face-Recognition-App',
    tag: 'Computer Vision',
    blurb:
      'A real-time face detection and recognition pipeline with embedding-based matching and an inference API.',
    challenge:
      'Recognize faces accurately in real time under varied lighting and angles, exposed as a clean API.',
    architecture:
      'Detection model locates faces, an embedding model maps each face to a vector, nearest-neighbor search against an enrolled gallery returns identity — served behind FastAPI.',
    stack: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'Embeddings', 'Vector Search'],
    decisions: [
      'Embedding + nearest-neighbor over classification for open-set enrollment.',
      'Batched GPU inference to keep throughput high.',
      'Confidence thresholds to control false positives.',
    ],
    results: [
      'Real-time recognition throughput',
      'Open-set enrollment without retraining',
      'Deployable inference API',
    ],
    lessons:
      'Good embeddings + a clean gallery beat a bigger classifier for practical recognition.',
    flow: 'vision',
  },
]

export const architectures = [
  {
    title: 'Production AI Pipeline',
    description:
      'Request enters an API gateway, routes through validation and rate limiting, hits the inference service with caching and observability, and returns a streamed response.',
    stages: ['Client', 'API Gateway', 'Inference', 'Cache', 'Response'],
  },
  {
    title: 'RAG Architecture',
    description:
      'Documents are chunked, embedded, and indexed. A query is embedded, retrieved, re-ranked, and passed to the LLM for grounded generation.',
    stages: ['Query', 'Embed', 'Retrieve', 'Re-rank', 'Generate'],
  },
  {
    title: 'Financial AI Platform',
    description:
      'Real-time market and portfolio streams feed a pipeline that enriches data, runs AI reasoning, and persists insights to PostgreSQL.',
    stages: ['Streams', 'Enrich', 'Reason', 'Persist', 'Serve'],
  },
  {
    title: 'Streaming AI Backend',
    description:
      'A client connects over WebSocket, the agent runtime calls tools and models, and tokens stream back continuously with memory in Redis.',
    stages: ['Socket', 'Agent', 'Tools', 'Memory', 'Stream'],
  },
  {
    title: 'MCP CRM Agent',
    description:
      'A conversational CRM request is interpreted by an agent, validated through MCP contracts, executed with scoped tools, and returned with an auditable result.',
    stages: ['Chat', 'Agent', 'MCP', 'CRM Tools', 'Result'],
  },
  {
    title: 'AI Interview Platform',
    description:
      'Candidate and role context drive an interview workflow that generates questions, captures answers, evaluates competencies, and produces structured feedback.',
    stages: ['Context', 'Questions', 'Interview', 'Evaluate', 'Feedback'],
  },
]

export const techStack = {
  Languages: ['Python', 'TypeScript', 'SQL', 'Bash'],
  Backend: ['FastAPI', 'WebSockets', 'REST', 'Postman'],
  AI: ['LLMs', 'RAG', 'LangChain', 'LangGraph', 'MCP', 'Embeddings', 'Computer Vision', 'OpenCV', 'YOLO', 'MediaPipe', 'AI Agents'],
  Frameworks: ['PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Pandas', 'NumPy'],
  Databases: ['PostgreSQL', 'Vector DB', 'MongoDB'],
  Cloud: ['AWS', 'GCP', 'Vercel', 'Serverless'],
  Observability: ['LangSmith', 'Langfuse'],
}

export const certifications = [
  {
    title: 'Agentic AI Bootcamp',
    issuer: 'Udemy',
    year: 'November 2026',
    link: 'https://drive.google.com/file/d/1Sjhm-TTAey1J8vQgL0SI8FxdlvMynMeD/view?usp=sharing',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    year: 'October 2026',
    link: 'https://drive.google.com/file/d/1hl1FjtRRxuQDMR5Z-psgHFCEdOXMo6wL/view?usp=sharing',
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    year: 'June 2026',
    link: 'https://drive.google.com/file/d/1VnzGhbq_ELhoaGs5FsiejyIFDHXrOn-j/view?usp=sharing',
  },
  {
    title: 'Ultimate RAG Bootcamp',
    issuer: 'Pathway AI',
    year: 'May 2026',
    link: 'https://drive.google.com/file/d/1BDkc5GnEypCKA4pnI_hHTVe8GMHjmBeJ/view?usp=drive_link',
  },
  {
    title: 'CS50P',
    issuer: 'Harvard University',
    year: 'March 2025 — April 2025',
    link: 'https://drive.google.com/file/d/1WzdNDV1WEAinSp8J9hFrWY5nr-VLZJTc/view?usp=drive_link',
  },
  {
    title: 'Python for Data Science',
    issuer: 'IIT Madras',
    year: 'January 2024 — February 2024',
    link: 'https://drive.google.com/file/d/15KsMj0_pNBFcA6IIX5LMtjrsm4qrEJf9/view?usp=sharing',
  },
]

export const githubStats = {
  username: 'krishnasingh-28',
}
