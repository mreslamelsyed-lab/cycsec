export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: string;
  features: string[];
  methodology: string[];
  deliverables: string[];
  faq: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: 'web-app-pentest',
    title: 'Web Application Penetration Testing',
    short: 'Identify exploitable vulnerabilities in your web apps before attackers do.',
    icon: 'Globe',
    features: ['Authentication & authorization', 'SQL Injection & XSS', 'CSRF & SSRF', 'IDOR / BOLA', 'Business logic flaws', 'Session management', 'Security misconfiguration'],
    methodology: ['Scope definition', 'Reconnaissance', 'Attack surface discovery', 'Vulnerability assessment', 'Manual testing', 'Controlled exploitation', 'Reporting', 'Retesting'],
    deliverables: ['Executive summary', 'Technical findings with CVSS', 'Proof-of-concept evidence', 'Remediation guidance', 'Retest report'],
    faq: [
      { q: 'How long does it take?', a: 'Typically 5–15 business days depending on scope.' },
      { q: 'Do you test production?', a: 'Only with written authorization; we often recommend staging first.' },
    ],
  },
  {
    slug: 'mobile-app-pentest',
    title: 'Mobile Application Penetration Testing',
    short: 'Android & iOS security assessments aligned with OWASP MASVS/MASTG.',
    icon: 'Smartphone',
    features: ['Insecure storage', 'API communication', 'Certificate pinning', 'Reverse engineering', 'Permissions audit', 'Crypto implementation', 'Runtime security'],
    methodology: ['Static analysis', 'Dynamic analysis', 'Network interception', 'Reverse engineering', 'Backend integration review'],
    deliverables: ['Findings report', 'MASVS mapping', 'Remediation steps', 'Retest verification'],
    faq: [{ q: 'Do you support both platforms?', a: 'Yes — Android and iOS.' }],
  },
  {
    slug: 'red-team',
    title: 'Red Team Operations',
    short: 'Simulate realistic adversaries to test detection and response.',
    icon: 'Crosshair',
    features: ['Threat modeling', 'External recon', 'Initial access', 'Privilege escalation', 'Lateral movement', 'Detection evaluation'],
    methodology: ['Rules of engagement', 'Recon', 'Execution', 'Reporting', 'Purple-team debrief'],
    deliverables: ['Attack narrative', 'Detection gaps', 'Executive summary', 'Technical debrief'],
    faq: [{ q: 'Is this authorized?', a: 'Always. Written authorization and rules of engagement are mandatory.' }],
  },
  {
    slug: 'vulnerability-assessment',
    title: 'Vulnerability Assessment',
    short: 'Classify, prioritize, and remediate known weaknesses efficiently.',
    icon: 'ScanSearch',
    features: ['Infrastructure scanning', 'Web VA', 'Configuration review', 'Risk prioritization'],
    methodology: ['Discovery', 'Scanning', 'Manual validation', 'Prioritization', 'Reporting'],
    deliverables: ['Risk-ranked findings', 'Remediation plan'],
    faq: [],
  },
  {
    slug: 'monitoring',
    title: 'Continuous Website Security Monitoring',
    short: 'Ongoing visibility into your attack surface and security posture.',
    icon: 'Activity',
    features: ['Uptime monitoring', 'SSL/TLS expiry alerts', 'DNS change detection', 'Security headers checks', 'Tech fingerprinting', 'Integrity monitoring'],
    methodology: ['Onboarding', 'Baseline capture', 'Continuous checks', 'Alert routing', 'Periodic review'],
    deliverables: ['Dashboard access', 'Alerting configuration', 'Monthly report'],
    faq: [{ q: 'Is this a full SIEM?', a: 'No — this is targeted website security monitoring, not a full SOC/SIEM.' }],
  },
  {
    slug: 'bug-bounty',
    title: 'Bug Bounty Program Management',
    short: 'Launch and run a professional vulnerability disclosure program.',
    icon: 'Bug',
    features: ['Program design', 'Scope & rules', 'Researcher coordination', 'Triage', 'Remediation tracking'],
    methodology: ['Design', 'Launch', 'Triage', 'Track', 'Close-out'],
    deliverables: ['Program playbook', 'Triage SLA', 'Monthly metrics'],
    faq: [],
  },
  {
    slug: 'api-security',
    title: 'API Security Testing',
    short: 'Deep assessment of REST, GraphQL, and business logic.',
    icon: 'PlugZap',
    features: ['Auth & authZ', 'BOLA / BFLA', 'Rate limiting', 'Mass assignment', 'Input validation', 'Data exposure'],
    methodology: ['Schema review', 'Manual testing', 'Automation', 'Reporting'],
    deliverables: ['Findings with request/response PoCs', 'Remediation guidance'],
    faq: [],
  },
  {
    slug: 'consulting',
    title: 'Security Consulting',
    short: 'Architecture reviews, roadmaps, and security program guidance.',
    icon: 'Lightbulb',
    features: ['Security architecture', 'Program maturity', 'Policy review', 'Training'],
    methodology: ['Discovery', 'Assessment', 'Roadmap', 'Enablement'],
    deliverables: ['Maturity report', 'Roadmap', 'Policy drafts'],
    faq: [],
  },
];

export const getService = (slug: string) => SERVICES.find(s => s.slug === slug);
