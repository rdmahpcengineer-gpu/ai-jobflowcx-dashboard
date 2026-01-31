-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Applications Table
CREATE TABLE applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_title TEXT NOT NULL,
    company_name TEXT NOT NULL,
    job_url TEXT,
    platform TEXT CHECK (platform IN ('LinkedIn', 'Indeed', 'Greenhouse', 'Lever', 'Other')),
    status TEXT CHECK (status IN ('Applied', 'Screening', 'Interview', 'Offer', 'Rejected', 'Ghosted')) DEFAULT 'Applied',
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    relevance_score INTEGER CHECK (relevance_score >= 0 AND relevance_score <= 100),
    notes TEXT
);

-- 2. Recruiter Inquiries Table
CREATE TABLE inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recruiter_name TEXT,
    company_name TEXT,
    platform TEXT CHECK (platform IN ('Email', 'LinkedIn', 'SMS', 'Other')),
    message_snippet TEXT,
    sentiment TEXT CHECK (sentiment IN ('Positive', 'Neutral', 'Action Required', 'Negative')),
    received_at TIMESTAMPTZ DEFAULT NOW(),
    status TEXT CHECK (status IN ('Pending', 'Replied', 'Meeting Scheduled', 'Ignored')) DEFAULT 'Pending'
);

-- 3. Authority Posts Table (Social Content)
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content TEXT NOT NULL,
    platform TEXT CHECK (platform IN ('LinkedIn', 'Twitter', 'Other')),
    status TEXT CHECK (status IN ('Draft', 'Scheduled', 'Published')) DEFAULT 'Draft',
    scheduled_for TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    topic_tag TEXT
);

-- 4. Forecast Metrics Table
CREATE TABLE forecast_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    date DATE NOT NULL UNIQUE,
    total_applications INTEGER DEFAULT 0,
    interviews_scheduled INTEGER DEFAULT 0,
    offers_received INTEGER DEFAULT 0,
    projected_offer_date DATE
);

-- 5. DM Outreach Campaigns
CREATE TABLE outreach_campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    target_persona TEXT,
    active BOOLEAN DEFAULT TRUE,
    total_targets INTEGER DEFAULT 0,
    contacted_count INTEGER DEFAULT 0,
    replied_count INTEGER DEFAULT 0,
    success_rate FLOAT GENERATED ALWAYS AS (CASE WHEN contacted_count > 0 THEN (replied_count::FLOAT / contacted_count) * 100 ELSE 0 END) STORED
);

-- Indexes for performance
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_inquiries_received_at ON inquiries(received_at);
CREATE INDEX idx_posts_status ON posts(status);
