# n8n Workflow Visualizations

## 1. Job Search Agent
```mermaid
graph TD
    A[Schedule Trigger (4h)] --> B[Fetch Jobs (LinkedIn/Indeed API)]
    B --> C{New Jobs Found?}
    C -->|Yes| D[Gemini: Evaluate JD Relevance]
    C -->|No| Z[End]
    D --> E{Score > 70?}
    E -->|No| Z
    E -->|Yes| F{Easy Apply?}
    F -->|Yes| G[HTTP Request: Submit Application]
    F -->|No| H[Browser Automation: Fill External Form]
    G --> I[Postgres: Insert 'Applied' Record]
    H --> I
```

## 2. Recruiter Inquiry Agent
```mermaid
graph TD
    A[Webhook (Email/LinkedIn/SMS)] --> B[Extract Sender & Message]
    B --> C[Gemini: Analyze Sentiment]
    C --> D{Sentiment Type}
    D -->|Action Required| E[Gemini: Draft Reply w/ Calendar]
    D -->|Positive| F[Gemini: Draft Enthusiastic Reply]
    D -->|Neutral/Negative| G[Draft Acknowledgement]
    E --> H[Postgres: Insert Inquiry]
    F --> H
    G --> H
    H --> I[Dashboard Real-time Event]
    H --> J[Send Reply (Gmail/LinkedIn Node)]
```

## 3. Authority Engine
```mermaid
graph TD
    A[Daily Trigger] --> B[Fetch News (HackerNews/RSS)]
    B --> C[Gemini: Summarize & Draft Post]
    C --> D[Slack: Request Approval]
    D --> E{User Approved?}
    E -->|Yes| F[LinkedIn API: Publish Post]
    E --> |No| G[Save as Draft]
    F --> H[Postgres: Log Post & URL]
    H --> I[Wait 24h]
    I --> J[Browser Scraper: Get Likes/Comments]
    J --> K[Postgres: Update Engagement Stats]
```

## 4. Forecasting Agent
```mermaid
graph TD
    A[Midnight Trigger] --> B[Postgres: Count Applications by Status]
    B --> C[Calculate Funnel Velocity]
    C --> D[Gemini: Predict Offer Date]
    D --> E[Postgres: Insert Forecast Datapoint]
```

## 5. DM Outreach Strategy
```mermaid
graph TD
    A[Manual Start/Schedule] --> B[Apollo/LinkedIn: Search Hiring Managers]
    B --> C[Loop: For Each Target]
    C --> D[Scrape Recent Posts]
    D --> E[Gemini: Personalize 3-Sentence DM]
    E --> F[Send DM (LinkedIn/Email)]
    F --> G[Postgres: Log Outreach]
    G --> H[Wait 3 Days]
    H --> I{Replied?}
    I -->|No| J[Send Follow-up]
    I -->|Yes| K[Mark Success]
```
