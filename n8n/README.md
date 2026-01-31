# AgenticFlow - n8n Automation Backend

This directory contains all n8n workflow automation files that power the AgenticFlow AI JobFlowCX Dashboard. These workflows implement the 5 autonomous agents that handle job searching, recruiter communications, content creation, forecasting, and outreach.

## 📁 Directory Structure

```
n8n/
├── workflows/
│   ├── 1-job-search/              # Job Search & Application Agent
│   ├── 2-recruiter-inquiry/       # Recruiter Inquiry Management Agent
│   ├── 3-authority-content/       # Authority/Content Creation Agent
│   ├── 4-forecasting/             # Career Pipeline Forecasting Agent
│   └── 5-outreach-dm/             # Outreach & DM Strategy Agent
├── configs/
│   └── vapi-assistant-config.json # Voice AI assistant configuration
├── shared/                         # Shared code snippets and prompts
├── docs/                           # Documentation and guides
└── README.md                       # This file
```

## 🤖 The 5 Autonomous Agents

### 1. Job Search & Application Agent
**Purpose:** Autonomously discover and apply to relevant job opportunities
**Files:**
- `workflows/1-job-search/job-search-gemini.json` - Lightweight Gemini-based workflow
- `workflows/1-job-search/job-search-openai-memory.json` - Enterprise workflow with vector memory

**Key Features:**
- Multi-platform job scraping (LinkedIn, Indeed, Upwork, Glassdoor, Adzuna)
- AI-powered resume matching and scoring
- Automatic application submission
- Duplicate detection
- ATS optimization

---

### 2. Recruiter Inquiry Agent
**Purpose:** Manage and respond to incoming recruiter communications
**File:** `workflows/2-recruiter-inquiry/recruiter-inquiry-agent.json`

**Key Features:**
- ✅ Multi-channel monitoring (Email, LinkedIn, SMS)
- ✅ AI sentiment analysis (Positive, Neutral, Action Required, Negative)
- ✅ Calendar integration for interview scheduling
- ✅ Context-aware auto-response generation
- ✅ Real-time dashboard notifications
- ✅ Auto-send with 24-hour approval window

---

### 3. Authority/Content Agent
**Purpose:** Build industry authority through automated content creation
**File:** `workflows/3-authority-content/authority-content-agent.json`

**Key Features:**
- Daily trending topic research (HackerNews, Tech News APIs)
- AI-generated thought leadership posts
- LinkedIn publishing automation
- Engagement tracking (likes, comments)
- Draft approval workflow via Slack
- Scheduled posting

---

### 4. Forecasting Agent
**Purpose:** Predict career pipeline outcomes and generate analytics
**File:** `workflows/4-forecasting/forecasting-agent.json`

**Key Features:**
- Funnel velocity analysis (Applied → Screening → Interview → Offer)
- Conversion rate calculations
- Projected offer date prediction
- AI-generated insights (Gemini)
- Daily metrics aggregation
- 60-day forecast datapoints for visualization

---

### 5. Outreach/DM Strategy Agent
**Purpose:** Connect with decision-makers through personalized outreach
**File:** `workflows/5-outreach-dm/outreach-dm-agent.json`

**Key Features:**
- Hiring manager identification (Apollo.io integration)
- LinkedIn profile scraping for context
- Hyper-personalized DM generation
- Automated follow-up sequences (3-day cadence)
- Campaign tracking and analytics
- Manual and scheduled triggers

---

## 🔧 Setup & Deployment

### Prerequisites
- n8n instance (self-hosted or cloud)
- PostgreSQL/Supabase database
- Qdrant vector database (for memory-enabled workflows)
- API credentials for:
  - Google Gemini AI or OpenAI
  - LinkedIn
  - Apollo.io
  - NewsAPI
  - Twilio (for SMS)
  - Google Calendar
  - Slack (optional, for notifications)

### Import Workflows

#### Option 1: n8n Cloud UI
1. Log into your n8n instance at https://czar-olla.app.n8n.cloud
2. Navigate to **Workflows**
3. Click **Import from File**
4. Upload each workflow JSON file
5. Configure credentials (see Credentials Setup below)
6. Activate workflows

#### Option 2: n8n CLI
```bash
# Navigate to n8n data directory
cd ~/.n8n

# Import all workflows
for workflow in /path/to/n8n/workflows/**/*.json; do
  n8n import:workflow --input="$workflow"
done
```

#### Option 3: Using the n8n MCP Server
See `docs/mcp-server-guide.md` for instructions on managing workflows via the MCP interface.

---

## 🔐 Credentials Setup

Each workflow requires specific credentials to be configured in n8n:

### Google Gemini API
- **Used in:** All agents (AI generation)
- **Setup:**
  1. Get API key from https://ai.google.dev/
  2. In n8n: Credentials → Add → Google Gemini API
  3. Enter API key
  4. Name it `google-gemini-api`

### PostgreSQL/Supabase
- **Used in:** All agents (data storage)
- **Setup:**
  1. Create database tables (see `docs/database-schema.sql`)
  2. In n8n: Credentials → Add → PostgreSQL
  3. Enter connection details
  4. Name it `postgres-db`

### LinkedIn API
- **Used in:** Authority Agent, Outreach Agent, Recruiter Inquiry Agent
- **Setup:**
  1. Create LinkedIn app at https://www.linkedin.com/developers/
  2. Get OAuth credentials
  3. In n8n: Credentials → Add → LinkedIn OAuth2 API
  4. Name it `linkedin-api`

### Apollo.io API
- **Used in:** Outreach Agent
- **Setup:**
  1. Get API key from Apollo.io
  2. In n8n: Credentials → Add → HTTP Header Auth
  3. Header Name: `X-Api-Key`
  4. Header Value: Your API key
  5. Name it `apollo-api-key`

### Google Calendar OAuth
- **Used in:** Recruiter Inquiry Agent
- **Setup:**
  1. Create OAuth credentials in Google Cloud Console
  2. In n8n: Credentials → Add → Google Calendar OAuth2 API
  3. Name it `google-calendar-oauth`

### Twilio (for SMS)
- **Used in:** Recruiter Inquiry Agent
- **Setup:**
  1. Get Twilio credentials from https://www.twilio.com/
  2. Configure webhook: `https://your-n8n-instance.com/webhook/sms-inbox-twilio`
  3. In n8n: Set up SMS webhook trigger

### Slack (Optional)
- **Used in:** Authority Agent, Recruiter Inquiry Agent
- **Setup:**
  1. Create Slack app
  2. In n8n: Credentials → Add → Slack API
  3. Name it `slack-api`

---

## 🌐 Environment Variables

Create a `.env` file in your n8n instance with:

```env
# AI APIs
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key

# News & Content
NEWSAPI_KEY=your_newsapi_key

# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=your_qdrant_api_key

# Calendar
GOOGLE_CALENDAR_ID=your_calendar_id@group.calendar.google.com

# Notifications
SLACK_CHANNEL_ID=C01234567
DASHBOARD_WEBHOOK_URL=https://your-dashboard.com

# User Config
USER_ID=your_user_id
USER_EMAIL=your_email@example.com

# n8n
N8N_WEBHOOK_URL=https://your-n8n-instance.com
```

---

## 📊 Database Schema

Before running workflows, create the required database tables:

```bash
psql $DATABASE_URL < docs/database-schema.sql
```

Required tables:
- `applications` - Job applications tracking
- `recruiter_inquiries` - Incoming recruiter messages
- `social_posts` - Authority content posts
- `forecast_metrics` - Daily pipeline analytics
- `outreach_campaigns` - DM outreach tracking
- `user_profile` - User resume and profile data

See `docs/database-schema.sql` for full schema.

---

## 🚀 Workflow Activation

### Recommended Activation Order:
1. **Job Search Agent** - Start collecting applications
2. **Recruiter Inquiry Agent** - Monitor incoming messages
3. **Forecasting Agent** - Begin analytics once data exists
4. **Authority Agent** - Build brand presence
5. **Outreach Agent** - Activate after profile is strong

### Trigger Schedules:
- **Job Search:** Every 4 hours
- **Recruiter Inquiry:** Real-time (webhooks)
- **Authority Agent:** Daily at 9 AM
- **Forecasting Agent:** Daily at midnight
- **Outreach Agent:** Mon/Wed/Fri at 10 AM

---

## 🧪 Testing Workflows

### Test Each Workflow:
```bash
# Test manually via webhook
curl -X POST https://your-n8n-instance.com/webhook/start-outreach-campaign \
  -H "Content-Type: application/json" \
  -d '{"test": true}'
```

### Use n8n Test Execution:
1. Open workflow in n8n editor
2. Click "Execute Workflow" (play button)
3. Check execution results
4. Verify data in database

---

## 📈 Monitoring & Maintenance

### Logs
- View executions: n8n UI → Executions
- Filter by workflow, status, date
- Check error logs for failed executions

### Performance
- Monitor execution times
- Check webhook response times
- Review AI API usage costs

### Updates
- Version workflows in git
- Test changes in staging environment
- Document breaking changes in CHANGELOG.md

---

## 🛠️ Troubleshooting

### Common Issues:

**1. Workflow not triggering:**
- Check webhook URLs are correct
- Verify cron expressions
- Ensure workflow is activated

**2. AI generation errors:**
- Verify API keys are valid
- Check API rate limits
- Review prompt syntax

**3. Database connection issues:**
- Test connection string
- Verify firewall rules
- Check SSL requirements

**4. LinkedIn API failures:**
- Re-authorize OAuth
- Check API rate limits
- Verify profile permissions

---

## 📚 Additional Resources

- [n8n Documentation](https://docs.n8n.io/)
- [Workflow Development Guide](docs/workflow-development.md)
- [API Integration Guide](docs/api-integrations.md)
- [Database Schema Reference](docs/database-schema.sql)
- [Deployment Guide](docs/deployment.md)

---

## 🤝 Contributing

When adding new workflows:
1. Follow naming convention: `agent-name-agent.json`
2. Add workflow README in the same directory
3. Document required credentials
4. Include example data
5. Test thoroughly before deploying

---

## 📝 License

MIT License - See LICENSE file for details

---

## 🆘 Support

For issues or questions:
- GitHub Issues: [Link to repo]
- Documentation: `/docs`
- n8n Community: https://community.n8n.io/

---

**Last Updated:** January 31, 2026
**Version:** 1.0.0
**Maintained by:** Czar Olla
