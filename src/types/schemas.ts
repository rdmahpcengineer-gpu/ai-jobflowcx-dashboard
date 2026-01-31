export type ApplicationStatus = 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Rejected' | 'Ghosted';
export type InquiryStatus = 'Pending' | 'Replied' | 'Meeting Scheduled' | 'Ignored';
export type PostStatus = 'Draft' | 'Scheduled' | 'Published';

export interface Application {
    id: string;
    job_title: string;
    company_name: string;
    job_url?: string;
    platform: 'LinkedIn' | 'Indeed' | 'Greenhouse' | 'Lever' | 'Other';
    status: ApplicationStatus;
    applied_at: string; // ISO Date string
    relevance_score: number;
    notes?: string;
}

export interface Inquiry {
    id: string;
    recruiter_name: string;
    company_name: string;
    platform: 'Email' | 'LinkedIn' | 'SMS' | 'Other';
    message_snippet: string;
    sentiment: 'Positive' | 'Neutral' | 'Action Required' | 'Negative';
    received_at: string; // ISO Date string
    status: InquiryStatus;
}

export interface SocialPost {
    id: string;
    content: string;
    platform: 'LinkedIn' | 'Twitter' | 'Other';
    status: PostStatus;
    scheduled_for?: string; // ISO Date string
    published_at?: string; // ISO Date string
    likes_count: number;
    comments_count: number;
    topic_tag?: string;
}

export interface ForecastDatapoint {
    date: string; // YYYY-MM-DD
    total_applications: number;
    interviews_scheduled: number;
    offers_received: number;
    projected_offer_date?: string;
}

export interface OutreachCampaign {
    id: string;
    target_persona: string;
    active: boolean;
    total_targets: number;
    contacted_count: number;
    replied_count: number;
    success_rate: number;
}
