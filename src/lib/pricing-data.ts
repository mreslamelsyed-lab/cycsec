export interface PricingPackage {
  id: string;
  name: string;
  description: string;
  price: number | null;
  currency: 'USD' | 'EGP';
  billing: 'one-time' | 'monthly' | 'custom';
  features: string[];
  cta: string;
  highlighted?: boolean;
  active: boolean;
}

// NOTE: Prices are placeholders. Only display pricing when the business
// approves actual values. Setting price=null renders "Request a Custom Quote".
export const PRICING: PricingPackage[] = [
  {
    id: 'essential',
    name: 'Essential',
    description: 'For startups and small businesses establishing a security baseline.',
    price: null,
    currency: 'USD',
    billing: 'custom',
    cta: 'Request a Custom Quote',
    features: [
      'Basic website security assessment',
      'Initial vulnerability discovery',
      'Security configuration review',
      'Basic technical report',
      'Remediation recommendations',
    ],
    active: true,
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'For growing businesses needing deeper assurance.',
    price: null,
    currency: 'USD',
    billing: 'custom',
    cta: 'Request a Custom Quote',
    features: [
      'Comprehensive web app pentest',
      'API security assessment',
      'Manual vulnerability validation',
      'Detailed technical report',
      'Executive summary',
      'Remediation consultation',
      'Retesting included',
    ],
    highlighted: true,
    active: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For larger organizations with complex environments.',
    price: null,
    currency: 'USD',
    billing: 'custom',
    cta: 'Request a Custom Quote',
    features: [
      'Advanced penetration testing',
      'Mobile app assessment',
      'Red Team engagement options',
      'Continuous monitoring options',
      'Dedicated engagement management',
      'Remediation verification',
      'Custom engagements',
    ],
    active: true,
  },
];
