// All site copy lives here. Content is drawn from the AI/ML-SWE and Cyber resumes.
// Wrap a word in *asterisks* to render it in the bold accent style.

export const site = {
  name: 'Prateek',
  role: 'AI/ML & Security Engineer',
  heroLines: ['building', '*secure*', '*smart*', 'systems', 'since 2023'],
  email: 'Prateek260205@gmail.com',
  emailNote: 'Best way to reach me',
  phone: '+91 74948 99583',
  phoneNote: 'Delhi, India',
  // Background music: put an mp3 in /public and set e.g. '/music.mp3'.
  // Leave null to use the built-in generated ambient track.
  music: null,
}

export const about = {
  label: 'About me',
  lines: [
    'ECE undergrad at MAIT who',
    'builds *ML systems* and',
    'breaks into web apps to',
    'make them *safer*.',
  ],
}

export const skills = [
  { title: 'AI / ML', desc: 'PyTorch, HuggingFace, XGBoost and scikit-learn: fine-tuned NLP, graph ML, computer vision.' },
  { title: 'Security', desc: 'VAPT with Nessus, OWASP ZAP and Burp Suite; Splunk SIEM, Wireshark, Metasploit, OWASP Top 10.' },
  { title: 'Backend', desc: 'Java, Python, FastAPI and Node.js on Oracle PL/SQL, PostgreSQL and MongoDB.' },
  { title: 'Cloud', desc: 'GCP, AWS EC2, Docker, Vercel and Render, plus n8n and LLM automation pipelines.' },
]

export const experience = {
  label: 'Experience',
  lines: ['Internships across *enterprise*', 'software, defence research', 'and *cybersecurity*'],
}

// `alt` is what appears when the row is hovered.
export const history = [
  { year: 'Now', role: 'Software Engineering Intern', alt: 'GCP, Oracle PL/SQL and applied ML', company: 'HCLTech · Jul 2026 – Present' },
  { year: '2026', role: 'Research Intern', alt: 'Laser rangefinder signal processing, ~70% less manual logging', company: 'DRDO · Jun – Jul 2026' },
  { year: '2025', role: 'Cybersecurity Intern', alt: '30+ VAPT findings, 12 SIEM incidents flagged', company: 'Deloitte · Jun – Aug 2025' },
  { year: '2023', role: 'B.Tech, ECE', alt: 'Electronics & Communication Engineering', company: 'MAIT, Delhi · 2023 – 2027' },
]

export const clients = {
  label: 'Projects',
  lines: ['Things I have *built*,', 'measured honestly and', 'shipped end to *end*'],
  items: [
    { name: 'Fraud Defense', desc: '6-agent fraud system for the Razorpay AI Buildathon: 0.91 precision / recall on 555k transactions, Louvain fraud-ring detection.' },
    { name: 'Finance Manager', desc: 'Flutter + FastAPI app with fine-tuned DistilBERT: 91% accuracy across 15 spending categories.' },
    { name: 'Second Brain', desc: 'n8n + Gemini pipeline turning placement emails into Telegram digests: 20 min a day down to under 2.' },
  ],
}

export const motto = {
  label: 'My motto',
  text: 'Less but better',
  credit: 'Dieter Rams',
}

export const socials = [
  { name: 'GitHub', note: 'Code & experiments', href: 'https://github.com/PRATEEK-260' },
  { name: 'LinkedIn', note: 'The serious version', href: 'https://www.linkedin.com/in/prateek-jangra' },
  { name: 'Resume · AI/ML', note: 'Software & ML roles', href: '/Prateek_Jangra_Resume_AIML_SWE.pdf' },
  { name: 'Resume · Cyber', note: 'Security roles', href: '/Prateek_Jangra_Resume_Cyber.pdf' },
]
