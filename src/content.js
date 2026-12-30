// All site copy lives here. Content is drawn from the resumes in ~/Desktop/Career/resume/current.
// Wrap a word in *asterisks* to render it in the bold accent style.
// `alt...` lines are what the cursor uncovers. Keep the same number of lines as the original.

export const site = {
  name: 'Prateek',
  role: 'AI/ML & Security Engineer',
  heroLines: ['building', '*secure*', '*smart*', 'systems', 'since 2023'],
  altRole: 'Still debugging',
  altHeroLines: ['breaking', '*my own*', '*code*', 'first', 'since 2023'],
  email: 'Prateek260205@gmail.com',
  emailNote: 'Best way to reach me',
  phone: '+91 74948 99583',
  phoneNote: 'Delhi, India',
}

export const about = {
  label: 'About me',
  lines: [
    'ECE undergrad at MAIT who',
    'builds *ML systems* and',
    'breaks into web apps to',
    'make them *safer*.',
  ],
  altLines: ['ECE student', 'who reads more', '*error logs* than', '*circuit diagrams*.'],
}

export const skills = [
  { title: 'AI / ML', desc: 'PyTorch, HuggingFace, XGBoost and scikit-learn: NLP, graph ML and computer vision.' },
  { title: 'Security', desc: 'Access control, data masking and audit logs; OWASP Top 10, Burp Suite, Wireshark and AI agent guardrails.' },
  { title: 'Backend', desc: 'Java, Python, FastAPI and Node.js on Oracle PL/SQL, PostgreSQL and MongoDB.' },
  { title: 'Cloud', desc: 'GCP, AWS EC2, Docker, Vercel and Render, plus n8n and LLM automation pipelines.' },
]

export const experience = {
  label: 'Experience',
  lines: ['Internships across', '*enterprise* software', 'and *defence* research'],
  altLines: ['Where I learnt that', '*slow queries* and laser', 'diodes both need *limits*'],
}

// `alt` is what appears when the row is hovered.
export const history = [
  { year: '2026', role: 'Software Engineering Intern', alt: 'GCP, Oracle PL/SQL and applied ML', company: 'HCLTech · Jul – Oct 2026' },
  { year: '2026', role: 'Research Intern', alt: 'Laser driver circuit simulation and Python analysis', company: 'DRDO · Jun – Aug 2026' },
  { year: '2023', role: 'B.Tech, ECE', alt: 'Electronics & Communication Engineering', company: 'MAIT, Delhi · 2023 – 2027' },
]

export const clients = {
  label: 'Projects',
  lines: ['Things I have *built*,', 'measured honestly and', 'shipped end to *end*'],
  altLines: ['Two *data leaks* made', 'my scores look great.', 'I fixed them. *Honest* now.'],
  items: [
    { name: 'Fraud Defense', href: 'https://github.com/PRATEEK-260/AI-fraud-detection', desc: '6-agent fraud system for the Razorpay AI Buildathon. Its transaction agent scored 0.91 precision and recall on 555k held-out transactions.' },
    { name: 'PM Copilot', href: 'https://github.com/PRATEEK-260/pm-copilot', desc: 'Two LangGraph agents that guard project scope and plan delivery. Code does the maths and a person approves every change.' },
    { name: 'Second Brain', href: 'https://github.com/PRATEEK-260/Second_Brain', desc: 'Self-hosted n8n + Gemini pipeline that filters placement emails and sends AI summaries to Telegram.' },
  ],
}

export const motto = {
  label: 'My motto',
  text: 'Less but better',
  credit: 'Dieter Rams',
  altText: 'Test then trust',
  altCredit: 'Prateek',
}

export const socials = [
  { name: 'GitHub', note: 'Code & experiments', href: 'https://github.com/PRATEEK-260' },
  { name: 'LinkedIn', note: 'The serious version', href: 'https://www.linkedin.com/in/prateek-jangra' },
  { name: 'Resume · Automation', note: 'Automation & AI roles', href: '/Prateek_Jangra_Resume_Automation_AI.pdf' },
  { name: 'Resume · Security', note: 'Security & GRC roles', href: '/Prateek_Jangra_Resume_Security_GRC.pdf' },
]
