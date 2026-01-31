-- AgenticFlow Database Schema
-- PostgreSQL/Supabase Schema for AgenticFlow AI JobFlowCX Dashboard
-- Version: 1.0.0
-- Last Updated: 2026-01-31

-- =============================================================================
-- EXTENSIONS
-- =============================================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable timestamp with timezone support
SET timezone = 'UTC';


-- =============================================================================
-- TABLE: applications
-- Purpose: Tracks all job applications submitted by the Job Search Agent
-- =============================================================================

CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Job Details
    job_title TEXT NOT NULL,
    company_name TEXT NOT NULL,
    job_description TEXT,
    job_url TEXT,

    -- Platform Info
    platform TEXT CHECK (platform IN ('LinkedIn', 'Indeed', 'Upwork', 'Glassdoor', 'Lever', 'Greenhouse', 'Other')),
    job_source_id TEXT, -- External ID from job platform

    -- Application Status
    status TEXT DEFAULT 'Applied' CHECK (status IN ('Applied', 'Screening', 'Interview', 'Offer', 'Rejected', 'Ghosted')),

    -- AI Matching
    relevance_score INTEGER CHECK (relevance_score >= 0 AND relevance_score <= 100),
    matching_reasoning TEXT,

    -- Application Materials
    tailored_resume TEXT,
    cover_letter TEXT,

    -- Additional Info
    notes TEXT,
    location TEXT,
    salary_range TEXT,
    job_type TEXT, -- 'Full-time', 'Contract', 'Part-time'
    experience_level TEXT, -- 'Entry', 'Mid', 'Senior', 'Lead'

    -- Timestamps
    applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_company ON applications(company_name);
CREATE INDEX idx_applications_platform ON applications(platform);
CREATE INDEX idx_applications_applied_at ON applications(applied_at DESC);
CREATE INDEX idx_applications_relevance ON applications(relevance_score DESC);

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON applications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- =============================================================================
-- TABLE: recruiter_inquiries
-- Purpose: Tracks incoming messages from recruiters across all channels
-- =============================================================================

CREATE TABLE IF NOT EXISTS recruiter_inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Sender Info
    sender_name TEXT NOT NULL,
    company_name TEXT,
    sender_contact TEXT, -- Email, LinkedIn URL, or phone number

    -- Message Details
    channel TEXT CHECK (channel IN ('Email', 'LinkedIn', 'SMS', 'Phone', 'Other')),
    message_body TEXT NOT NULL,
    message_snippet TEXT, -- First 200 chars for display

    -- AI Analysis
    sentiment TEXT CHECK (sentiment IN ('Positive', 'Neutral', 'Action Required', 'Negative')),
    intent TEXT, -- 'Initial Outreach', 'Interview Scheduling', 'Offer', etc.
    action_items JSONB, -- Array of action items
    key_details JSONB, -- Extracted details (interview_date, salary_range, etc.)

    -- Response Management
    draft_response TEXT,
    suggested_tone TEXT,
    status TEXT DEFAULT 'Pending Review' CHECK (status IN ('Pending Review', 'Replied', 'Meeting Scheduled', 'Ignored', 'Auto-replied')),

    -- Timestamps
    received_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    replied_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_inquiries_sentiment ON recruiter_inquiries(sentiment);
CREATE INDEX idx_inquiries_status ON recruiter_inquiries(status);
CREATE INDEX idx_inquiries_channel ON recruiter_inquiries(channel);
CREATE INDEX idx_inquiries_received_at ON recruiter_inquiries(received_at DESC);
CREATE INDEX idx_inquiries_company ON recruiter_inquiries(company_name);

-- Update trigger
CREATE TRIGGER update_inquiries_updated_at BEFORE UPDATE ON recruiter_inquiries
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- =============================================================================
-- TABLE: social_posts
-- Purpose: Tracks authority content posts created by the Authority Agent
-- =============================================================================

CREATE TABLE IF NOT EXISTS social_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Content
    content TEXT NOT NULL,
    topic_tag TEXT, -- 'Tech Trends', 'Career Advice', 'Technical Deep Dive'

    -- Platform
    platform TEXT CHECK (platform IN ('LinkedIn', 'Twitter', 'Medium', 'Substack', 'Other')),

    -- Status
    status TEXT DEFAULT 'Draft' CHECK (status IN ('Draft', 'Scheduled', 'Published', 'Failed')),

    -- External IDs
    linkedin_post_id TEXT,
    twitter_post_id TEXT,
    external_url TEXT,

    -- Engagement Metrics
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    shares_count INTEGER DEFAULT 0,
    views_count INTEGER DEFAULT 0,

    -- Timestamps
    scheduled_at TIMESTAMP WITH TIME ZONE,
    published_at TIMESTAMP WITH TIME ZONE,
    last_engagement_check TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_posts_status ON social_posts(status);
CREATE INDEX idx_posts_platform ON social_posts(platform);
CREATE INDEX idx_posts_published_at ON social_posts(published_at DESC);
CREATE INDEX idx_posts_topic ON social_posts(topic_tag);

-- Update trigger
CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON social_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- =============================================================================
-- TABLE: forecast_metrics
-- Purpose: Daily career pipeline forecasts generated by Forecasting Agent
-- =============================================================================

CREATE TABLE IF NOT EXISTS forecast_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Current State
    total_applied INTEGER DEFAULT 0,
    total_screening INTEGER DEFAULT 0,
    total_interviews INTEGER DEFAULT 0,
    total_offers INTEGER DEFAULT 0,

    -- Conversion Rates (%)
    screening_rate DECIMAL(5,2),
    interview_rate DECIMAL(5,2),
    offer_rate DECIMAL(5,2),

    -- Velocity Metrics
    apps_per_day DECIMAL(5,2),
    avg_days_to_screening INTEGER,
    avg_days_to_interview INTEGER,
    avg_days_to_offer INTEGER,

    -- Forecast
    projected_offers INTEGER,
    projected_offer_date DATE,
    confidence_level TEXT CHECK (confidence_level IN ('High', 'Medium', 'Low')),

    -- AI Insights
    ai_insights TEXT,

    -- Forecast Datapoints (for visualization)
    forecast_datapoints JSONB, -- Array of {date, probability, applications, interviews, offers}

    -- Timestamps
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_forecast_generated_at ON forecast_metrics(generated_at DESC);
CREATE INDEX idx_forecast_offer_date ON forecast_metrics(projected_offer_date);

-- Ensure only one forecast per day
CREATE UNIQUE INDEX idx_forecast_daily ON forecast_metrics(DATE(generated_at));


-- =============================================================================
-- TABLE: outreach_campaigns
-- Purpose: Tracks DM outreach campaigns to hiring managers
-- =============================================================================

CREATE TABLE IF NOT EXISTS outreach_campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Target Info
    target_name TEXT NOT NULL,
    target_title TEXT,
    target_company TEXT NOT NULL,
    target_linkedin_url TEXT,
    target_email TEXT,

    -- Personalization Context
    profile_headline TEXT,
    recent_activity TEXT,
    personalization_data JSONB,

    -- Outreach Details
    channel TEXT CHECK (channel IN ('LinkedIn', 'Email', 'Twitter', 'Other')),
    message_sent TEXT NOT NULL,

    -- Follow-up
    follow_up_scheduled TIMESTAMP WITH TIME ZONE,
    follow_up_sent_at TIMESTAMP WITH TIME ZONE,
    follow_up_message TEXT,

    -- Status
    status TEXT DEFAULT 'Sent' CHECK (status IN ('Sent', 'Follow-up Sent', 'Replied', 'Meeting Scheduled', 'No Response', 'Declined')),

    -- Response Tracking
    reply_received_at TIMESTAMP WITH TIME ZONE,
    reply_content TEXT,

    -- Timestamps
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_outreach_status ON outreach_campaigns(status);
CREATE INDEX idx_outreach_company ON outreach_campaigns(target_company);
CREATE INDEX idx_outreach_sent_at ON outreach_campaigns(sent_at DESC);
CREATE INDEX idx_outreach_follow_up ON outreach_campaigns(follow_up_scheduled);

-- Prevent duplicate outreach to same person within 30 days
CREATE UNIQUE INDEX idx_outreach_unique_recent
    ON outreach_campaigns(target_linkedin_url, DATE(sent_at))
    WHERE sent_at >= NOW() - INTERVAL '30 days';

-- Update trigger
CREATE TRIGGER update_outreach_updated_at BEFORE UPDATE ON outreach_campaigns
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- =============================================================================
-- TABLE: user_profile
-- Purpose: Stores user resume and profile data for AI personalization
-- =============================================================================

CREATE TABLE IF NOT EXISTS user_profile (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Personal Info
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT,
    location TEXT,
    linkedin_url TEXT,
    github_url TEXT,
    portfolio_url TEXT,

    -- Resume Data
    resume_text TEXT NOT NULL,
    resume_summary TEXT,
    key_skills TEXT[], -- Array of skills
    experience_years INTEGER,

    -- Work Experience (JSONB array)
    work_experience JSONB,
    -- Format: [{"company": "X", "title": "Y", "duration": "Z", "achievements": []}]

    -- Education
    education JSONB,
    -- Format: [{"degree": "BS CS", "school": "X", "year": 2020}]

    -- Recent Projects
    recent_projects TEXT,

    -- Preferences
    job_preferences JSONB,
    -- Format: {"remote_only": true, "min_salary": 150000, "preferred_companies": []}

    -- AI Embeddings (for vector search)
    resume_embedding VECTOR(1536), -- Requires pgvector extension

    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_user_email ON user_profile(email);

-- Update trigger
CREATE TRIGGER update_profile_updated_at BEFORE UPDATE ON user_profile
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- =============================================================================
-- TABLE: activity_log
-- Purpose: Audit trail of all agent actions for debugging and analytics
-- =============================================================================

CREATE TABLE IF NOT EXISTS activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Agent Info
    agent_name TEXT NOT NULL, -- 'Job Search', 'Recruiter Inquiry', etc.
    action_type TEXT NOT NULL, -- 'Application Sent', 'DM Sent', 'Post Published'

    -- Action Details
    action_description TEXT,
    target_entity TEXT, -- Company name, recruiter name, etc.

    -- Metadata
    metadata JSONB,

    -- Result
    status TEXT CHECK (status IN ('Success', 'Failed', 'Partial')),
    error_message TEXT,

    -- Timestamps
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_activity_agent ON activity_log(agent_name);
CREATE INDEX idx_activity_executed_at ON activity_log(executed_at DESC);
CREATE INDEX idx_activity_status ON activity_log(status);


-- =============================================================================
-- VIEWS FOR DASHBOARD
-- =============================================================================

-- Applications Summary View
CREATE OR REPLACE VIEW v_applications_summary AS
SELECT
    COUNT(*) FILTER (WHERE status = 'Applied') as total_applied,
    COUNT(*) FILTER (WHERE status = 'Screening') as total_screening,
    COUNT(*) FILTER (WHERE status = 'Interview') as total_interviews,
    COUNT(*) FILTER (WHERE status = 'Offer') as total_offers,
    COUNT(*) FILTER (WHERE status = 'Rejected') as total_rejected,
    COUNT(*) FILTER (WHERE status = 'Ghosted') as total_ghosted,
    AVG(relevance_score) as avg_relevance_score,
    COUNT(*) as total_applications
FROM applications
WHERE applied_at >= NOW() - INTERVAL '90 days';

-- Recent Activity View
CREATE OR REPLACE VIEW v_recent_activity AS
SELECT
    'Application Sent' as activity_type,
    company_name as target,
    job_title as details,
    applied_at as timestamp
FROM applications
WHERE applied_at >= NOW() - INTERVAL '7 days'

UNION ALL

SELECT
    'Recruiter Inquiry' as activity_type,
    sender_name as target,
    message_snippet as details,
    received_at as timestamp
FROM recruiter_inquiries
WHERE received_at >= NOW() - INTERVAL '7 days'

UNION ALL

SELECT
    'Post Published' as activity_type,
    platform as target,
    LEFT(content, 100) as details,
    published_at as timestamp
FROM social_posts
WHERE published_at >= NOW() - INTERVAL '7 days'

UNION ALL

SELECT
    'DM Sent' as activity_type,
    target_name as target,
    target_company as details,
    sent_at as timestamp
FROM outreach_campaigns
WHERE sent_at >= NOW() - INTERVAL '7 days'

ORDER BY timestamp DESC
LIMIT 50;


-- =============================================================================
-- SAMPLE DATA (Optional - for testing)
-- =============================================================================

-- Insert sample user profile
-- INSERT INTO user_profile (full_name, email, resume_text, resume_summary, key_skills, experience_years)
-- VALUES (
--     'John Doe',
--     'john.doe@example.com',
--     'Full resume text here...',
--     'Experienced software engineer with 5+ years in full-stack development',
--     ARRAY['Python', 'React', 'AWS', 'PostgreSQL', 'Docker'],
--     5
-- );


-- =============================================================================
-- GRANTS & PERMISSIONS
-- =============================================================================

-- Grant permissions to n8n user (adjust username as needed)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO n8n_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO n8n_user;
-- GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO n8n_user;


-- =============================================================================
-- MAINTENANCE
-- =============================================================================

-- Cleanup old activity logs (run periodically)
-- DELETE FROM activity_log WHERE executed_at < NOW() - INTERVAL '90 days';

-- Vacuum tables for performance
-- VACUUM ANALYZE;


-- =============================================================================
-- NOTES
-- =============================================================================

-- 1. Run this schema in your PostgreSQL/Supabase database
-- 2. Ensure UUID extension is enabled
-- 3. For vector embeddings, install pgvector extension:
--    CREATE EXTENSION IF NOT EXISTS vector;
-- 4. Backup your database regularly
-- 5. Monitor table sizes and index performance
-- 6. Consider partitioning large tables (applications, activity_log) by date
