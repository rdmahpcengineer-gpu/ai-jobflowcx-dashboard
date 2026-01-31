
export type ApplicationStatus = 'Applied' | 'Screening' | 'Interviewing' | 'Technical' | 'Offer' | 'Rejected';

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  appliedDate: string;
  status: ApplicationStatus;
  source: string;
  likelihood: number;
}

export interface RecruiterInquiry {
  id: string;
  name: string;
  company: string;
  platform: 'Email' | 'Phone' | 'LinkedIn' | 'SMS';
  content: string;
  timestamp: string;
  sentiment: 'Positive' | 'Neutral' | 'Action Required';
}

export interface AuthorityPost {
  id: string;
  platform: 'Twitter' | 'LinkedIn' | 'Medium' | 'Substack';
  title: string;
  engagement: number;
  status: 'Scheduled' | 'Live' | 'Drafting';
  timestamp: string;
}

export interface ForecastData {
  date: string;
  probability: number;
}
