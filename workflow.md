# Workflows

This document details the n8n implementation logic for each agent.

## 1. Job Search & Application Workflow
**Trigger:** Schedule (Every 4 Hours)
**Steps:**
1.  **Fetch:** Query APIs/Scrapers for new jobs matching "keywords".
2.  **Filter (Gemini):**
    - Input: `Job Description`, `Resume`.
    - Output: `Relevance Score (0-100)`, `Reasoning`.
    - Logic: If Score < 70, Discard.
3.  **Apply:**
    - If `Easy Apply` available: Use API submitter.
    - If `External`: Use Browser Automation (Puppeteer) or flag for user review.
4.  **Log:** Insert record into `applications` table (`status='Applied'`).

## 2. Recruiter Inquiry Workflow
**Trigger:** Webhook (Email/LinkedIn/SMS)
**Steps:**
1.  **Parse:** Extract Sender Name, Company, Message Body.
2.  **Analyze (Gemini):**
    - Determine Sentiment.
    - specific request (e.g., "Are you available Tuesday?").
3.  **Draft:** Generate response based on calendar availability (if requested) or standard acknowledgment.
4.  **Notify:** Update Real-time Dashboard Feed.
5.  **Log:** Insert into `inquiries` table.

## 3. Authority Engine Workflow
**Trigger:** Daily Schedule
**Steps:**
1.  **Research:** GET top 5 trending articles from Hacker News/TechCrunch.
2.  **Draft (Gemini):** Create a "Thought Leadership" LinkedIn post summarizing the news with a unique take.
3.  **Approval (Optional):** Send draft to Slack/Dashboard for user "Approve/Edit".
4.  **Publish:** POST to LinkedIn API.
5.  **Track:** (Separate process) Daily scrape of post URLs to update `likes` and `comments` in `posts` table.

## 4. Forecasting Workflow
**Trigger:** Daily (Midnight)
**Steps:**
1.  **Aggregate:** SQL Query `COUNT(*)` from `applications` group by `status`.
2.  **Calculate:** Compute velocity (avg days between stages).
3.  **Predict (Gemini/Math):** Estimate "Offers by [Date]" based on current funnel depth.
4.  **Store:** Update `forecast_metrics` table.

## 5. DM Outreach Workflow
**Trigger:** Manual Start or Schedule
**Steps:**
1.  **Search:** Find "Hiring Managers" at companies with open roles.
2.  **Profile:** Get recent headers/posts from target.
3.  **Compose (Gemini):** Write 3-sentence DM:
    - Sentence 1: Hook (reference their post/work).
    - Sentence 2: Value Prop (connect to user's skill).
    - Sentence 3: Soft CTA ("Open to chat?").
4.  **Send:** Dispatch via LinkedIn/Email.
5.  **Sequence:** Schedule follow-up check in 3 days.
