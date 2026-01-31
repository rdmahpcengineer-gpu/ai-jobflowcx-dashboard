# AgenticFlow: n8n Workflow Specification

This document details the backend automation logic required to populate the AgenticFlow dashboard metrics. All workflows are designed for implementation in **n8n**.

## 1. Job Search & Application Agent
**Purpose:** Autonomously find and apply to roles matching the user's profile.
**Feeds:** `APPLICATIONS` table.

### Workflow Nodes:
1.  **Schedule Trigger:** Runs every 4 hours.
2.  **API/RSS Fetchers:** Scrapes LinkedIn, Indeed, Greenhouse, and Lever APIs for keyword matches.
3.  **LLM Filter (Gemini):** Evaluates JD vs. Resume for "Likelihood" and "Relevance."
4.  **Application Logic:**
    *   *Path A (API):* Submits via Greenhouse/Lever API.
    *   *Path B (Browser):* Triggers a Puppeteer/Playwright script for manual forms.
5.  **Database Update:** Inserts entry into `applications` table with status `Applied`.

---

## 2. Recruiter Inquiry & Sentiment Engine
**Purpose:** Centralize inquiries from multiple platforms and analyze sentiment.
**Feeds:** `RecruiterFeed` component.

### Workflow Nodes:
1.  **Incoming Triggers:**
    *   IMAP (Email) for new recruiter emails.
    *   Webhook (via LinkedIn automation tools like PhantomBuster/Dripify).
    *   Twilio/SMS Webhook.
2.  **LLM Categorization:**
    *   Analyzes message for `Positive`, `Neutral`, or `Action Required`.
    *   Extracts Recruiter Name and Company.
3.  **Draft Auto-Reply:** Generates a personalized response based on user availability.
4.  **Database Update:** Inserts into `inquiries` table; pushes real-time notification to dashboard.

---

## 3. Authority Engine (Social Content)
**Purpose:** Automate industry presence to attract inbound inquiries.
**Feeds:** `AuthoritySection` component.

### Workflow Nodes:
1.  **Topic Research:** Fetches trending AI/Engineering news from Hacker News or RSS.
2.  **Content Generation:** Gemini transforms news into "Authority Posts" (LinkedIn long-form, Twitter threads).
3.  **Human-in-the-loop (Optional):** Sends a Slack/Discord notification for user approval.
4.  **Distribution:** Posts to LinkedIn/Twitter APIs.
5.  **Analytics Scraper:** Runs daily to fetch engagement (likes/comments) and update the `engagement` metric in the `posts` table.

---

## 4. Forecasting & Pipeline Analytics
**Purpose:** Predict landing probability based on funnel velocity.
**Feeds:** `ForecastingChart` component.

### Workflow Nodes:
1.  **Daily Trigger:** Runs at 12:00 AM.
2.  **Funnel Data Fetch:** Calculates count of `Applied` vs `Screening` vs `Interview`.
3.  **Prediction Logic:**
    *   Input: (Current funnel stats + Historic conversion rates).
    *   LLM Reasoning: Evaluates if current velocity will lead to an offer by a specific date.
4.  **Database Update:** Updates `forecast_data` points for the dashboard chart.

---

## 5. Direct Message (DM) Outreach Strategy
**Purpose:** Automate cold networking with Hiring Managers.
**Feeds:** `Automated DM Strategy` section.

### Workflow Nodes:
1.  **Target Discovery:** Search Apollo.io or LinkedIn for "VP Engineering" at target companies.
2.  **Contextual Research:** Scrapes the target's recent posts or company news.
3.  **Hyper-Personalization:** Gemini drafts a 3-sentence DM referencing their specific work.
4.  **Sequence Logic:** Sends message -> waits 3 days -> checks for response -> sends follow-up.
5.  **Metric Tracking:** Increments `Success Rate` when a response is detected.

---

## Technical Infrastructure Requirements
- **Database:** PostgreSQL or Supabase (Primary storage for all tables).
- **LLM Provider:** Google Gemini 2.5 (Reasoning and content generation).
- **Storage:** S3/Cloudinary for storing parsed Resume PDFs.
- **n8n Version:** v1.0+ (Self-hosted or Cloud).
