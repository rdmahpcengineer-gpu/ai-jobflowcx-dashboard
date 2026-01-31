import { Application, Inquiry, SocialPost, ForecastDatapoint, OutreachCampaign } from './types/schemas';

export const mockApplications: Application[] = [
    {
        id: '1',
        job_title: 'Senior Frontend Engineer',
        company_name: 'TechFlow AI',
        platform: 'LinkedIn',
        status: 'Interview',
        applied_at: '2023-10-15T10:00:00Z',
        relevance_score: 92,
        notes: 'Referral from Sarah.'
    },
    {
        id: '2',
        job_title: 'Full Stack Developer',
        company_name: 'InnovateCorp',
        platform: 'Greenhouse',
        status: 'Applied',
        applied_at: '2023-10-18T14:30:00Z',
        relevance_score: 85
    },
    {
        id: '3',
        job_title: 'React Native Lead',
        company_name: 'MobileFirst',
        platform: 'Indeed',
        status: 'Rejected',
        applied_at: '2023-10-10T09:00:00Z',
        relevance_score: 60
    }
];

export const mockInquiries: Inquiry[] = [
    {
        id: '101',
        recruiter_name: 'Alice Smith',
        company_name: 'Google',
        platform: 'LinkedIn',
        message_snippet: 'Hi, I saw your profile and thought you would be a great fit for our L5 role...',
        sentiment: 'Positive',
        received_at: '2023-10-20T11:00:00Z',
        status: 'Pending'
    },
    {
        id: '102',
        recruiter_name: 'Bob Jones',
        company_name: 'Startup Stealth',
        platform: 'Email',
        message_snippet: 'Are you open to contract roles?',
        sentiment: 'Neutral',
        received_at: '2023-10-19T16:20:00Z',
        status: 'Replied'
    }
];

export const mockPosts: SocialPost[] = [
    {
        id: '201',
        content: 'Just published a new article on Agentic Workflows with n8n! #AI #Automation',
        platform: 'LinkedIn',
        status: 'Published',
        published_at: '2023-10-18T08:00:00Z',
        likes_count: 142,
        comments_count: 23,
        topic_tag: 'AI Engineering'
    },
    {
        id: '202',
        content: 'Thinking about the future of work...',
        platform: 'Twitter',
        status: 'Draft',
        likes_count: 0,
        comments_count: 0,
        topic_tag: 'Career Growth'
    }
];

export const mockForecastData: ForecastDatapoint[] = [
    { date: '2023-11-01', total_applications: 10, interviews_scheduled: 1, offers_received: 0 },
    { date: '2023-11-08', total_applications: 25, interviews_scheduled: 3, offers_received: 0 },
    { date: '2023-11-15', total_applications: 45, interviews_scheduled: 5, offers_received: 1 },
    { date: '2023-11-22', total_applications: 60, interviews_scheduled: 8, offers_received: 2 }
];

export const mockOutreachCampaign: OutreachCampaign = {
    id: 'campaign-001',
    target_persona: 'Hiring Managers & Senior Architects in AI/Web3',
    active: true,
    total_targets: 150,
    contacted_count: 85,
    replied_count: 28,
    success_rate: 32.9
};
