# Agents

This document defines the autonomous agents operating within AgenticFlow.

## 1. Job Search & Application Agent
**Role:** Recruitment Specialist & Applicant
**Objective:** Autonomously identify opportunities and submit applications.
**Capabilities:**
- Aggregating job listings from LinkedIn, Indeed, Greenhouse, Lever.
- Evaluating job descriptions against user resume using Gemini.
- Submitting applications via API or simulating browser interactions.
- Updating the `APPLICATIONS` database.

## 2. Recruiter Inquiry Agent
**Role:** Communications Manager
**Objective:** Manage and triage incoming recruiter communications.
**Capabilities:**
- Monitoring Email (IMAP), SMS, and LinkedIn inboxes.
- Analyzing sentiment of incoming messages (Positive/Neutral/Action Required).
- Drafting context-aware auto-replies.
- Scheduling interviews (integration with Calendar).

## 3. Authority Agent
**Role:** Content Strategist
**Objective:** Build industry authority through automated content creation.
**Capabilities:**
- researching trending topics (Hacker News, RSS).
- Generating "Authority Posts" for LinkedIn/Twitter using Gemini.
- Scheduling and posting content.
- Tracking engagement metrics (Likes, Comments, Reach).

## 4. Forecasting Agent
**Role:** Data Analyst
**Objective:** Predict career pipeline outcomes.
**Capabilities:**
- Analyzing funnel velocity (Applied -> Interview -> Offer).
- Forecasting offer probabilities based on historical data.
- Generating visualization data for the dashboard.

## 5. Outreach Agent (DM Strategy)
**Role:** Networker
**Objective:** Connect with decision-makers (Hiring Managers).
**Capabilities:**
- Identifying targets (e.g., VP Engineering) via Apollo.io/LinkedIn.
- Scraping target profiles for personalization context.
- Drafting and sending hyper-personalized network connection requests/DMs.
- Managing follow-up sequences.
