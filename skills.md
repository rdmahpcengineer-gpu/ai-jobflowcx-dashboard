# Skills

The following skills are required for the agents to execute their workflows effectively.

## Data Acquisition (Scraping & API)
- **Job Board Scraping:** Ability to parse HTML/JSON from Greenhouse, Lever, LinkedIn, Indeed.
- **Profile Scraping:** Extracting work history and recent activity from LinkedIn profiles.
- **News Aggregation:** Fetching RSS feeds and calling news APIs (e.g., Hacker News).
- **Email/SMS Parsing:** Reading IMAP headers/bodies and handling Webhook payloads.

## Intelligence (LLM - Gemini 2.5)
- **Resume Matching:** Comparing Job Description (JD) text with Resume PDF content to score relevance.
- **Sentiment Analysis:** Classifying text as Positive, Neutral, or Negative/Action Required.
- **Content Generation:** Writing professional posts, emails, and DMs in specific tones.
- **Contextualization:** Using scraped person-data to personalize messages.

## Automation & Integration
- **Browser Automation:** Using Puppeteer/Playwright node (in n8n) to fill complex forms.
- **API Interaction:** Making HTTP POST/GET requests to 3rd party services.
- **Database Management:** Inserting, Updating, and Querying PostgreSQL tables.
- **State Management:** Tracking status in Redis/DB (e.g., "Applied", "Replied", "Follow-up Pending").

## Analytics
- **Funnel Calculation:** Computing conversion rates between pipeline stages.
- **Time-Series Analysis:** Projecting dates based on velocity.
