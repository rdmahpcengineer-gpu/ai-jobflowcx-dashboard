
import { JobApplication, RecruiterInquiry, AuthorityPost, ForecastData } from './types';

export const APPLICATIONS: JobApplication[] = [
  { id: '1', company: 'Google', role: 'Senior AI Engineer', appliedDate: '2024-05-10', status: 'Interviewing', source: 'Direct', likelihood: 65 },
  { id: '2', company: 'Stripe', role: 'Staff Frontend Engineer', appliedDate: '2024-05-12', status: 'Technical', source: 'LinkedIn', likelihood: 45 },
  { id: '3', company: 'Vercel', role: 'DevRel Manager', appliedDate: '2024-05-14', status: 'Applied', source: 'Greenhouse', likelihood: 20 },
  { id: '4', company: 'OpenAI', role: 'Product Designer', appliedDate: '2024-05-15', status: 'Screening', source: 'Referral', likelihood: 80 },
  { id: '5', company: 'Anthropic', role: 'System Architect', appliedDate: '2024-05-16', status: 'Applied', source: 'Direct', likelihood: 15 },
];

export const INQUIRIES: RecruiterInquiry[] = [
  { id: '1', name: 'Sarah Miller', company: 'Meta', platform: 'LinkedIn', content: 'Loved your recent post on RAG architectures. Would love to chat about...', timestamp: '2 hours ago', sentiment: 'Positive' },
  { id: '2', name: 'James Chen', company: 'Revolut', platform: 'Email', content: 'Follow-up regarding your technical test. Please book a slot for...', timestamp: '5 hours ago', sentiment: 'Action Required' },
  { id: '3', name: 'Automated Agent', company: 'Airbnb', platform: 'SMS', content: 'Confirming your interview for tomorrow at 10 AM PST.', timestamp: 'Yesterday', sentiment: 'Neutral' },
  { id: '4', name: 'Elena Rodriguez', company: 'Tesla', platform: 'Phone', content: 'Voicemail: Requesting clarification on your relocation preferences.', timestamp: 'Yesterday', sentiment: 'Action Required' },
];

export const POSTS: AuthorityPost[] = [
  { id: '1', platform: 'LinkedIn', title: 'The Future of Agentic Workflows in Hiring', engagement: 1240, status: 'Live', timestamp: 'Today' },
  { id: '2', platform: 'Twitter', title: 'Why React Server Components are the new standard', engagement: 450, status: 'Live', timestamp: 'Yesterday' },
  { id: '3', platform: 'Medium', title: 'How I built a career in AI without a PhD', engagement: 0, status: 'Scheduled', timestamp: 'Tomorrow' },
];

export const FORECAST_DATA: ForecastData[] = [
  { date: 'May 10', probability: 10 },
  { date: 'May 12', probability: 15 },
  { date: 'May 14', probability: 28 },
  { date: 'May 16', probability: 42 },
  { date: 'May 18', probability: 55 },
  { date: 'May 20', probability: 72 },
  { date: 'May 22', probability: 85 },
];
