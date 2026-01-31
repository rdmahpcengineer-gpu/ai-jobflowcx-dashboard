# Job Search & Application Agent

Autonomous agent that discovers relevant job opportunities and submits applications 24/7.

## 📋 Overview

This agent aggregates job listings from multiple platforms, evaluates them against your resume using AI, and automatically submits applications to the most relevant positions.

## 📂 Workflows

### 1. `job-search-gemini.json` (Recommended for most users)
**Lightweight Gemini-based workflow**

**Features:**
- ✅ 5 job sources (Indeed, LinkedIn, Upwork, Glassdoor, Adzuna)
- ✅ AI resume matching (Gemini 2.0 Flash)
- ✅ Automatic cover letter generation
- ✅ Duplicate detection
- ✅ Google Sheets + Supabase storage
- ✅ Email notifications

**Best for:** Individuals, small-scale job search, cost-effective

### 2. `job-search-openai-memory.json`
**Enterprise workflow with vector memory**

**Features:**
- ✅ Resume embedding & vector search (Qdrant)
- ✅ Company research automation
- ✅ ATS scoring with GPT-4o
- ✅ Advanced duplicate detection (similarity + recency)
- ✅ Email management integration
- ✅ Vapi voice assistant integration
- ✅ PostgreSQL + Qdrant dual storage

**Best for:** Power users, high-volume applications, advanced analytics

---

## 🚀 Setup Instructions

### Prerequisites
1. n8n instance running
2. Database (Supabase or PostgreSQL)
3. Google Gemini API key (or OpenAI for enterprise workflow)
4. Job platform API access (optional for enhanced scraping)

### Step 1: Import Workflow
```bash
# In n8n UI:
1. Go to Workflows > Import from File
2. Select job-search-gemini.json or job-search-openai-memory.json
3. Click Import
```

### Step 2: Configure Credentials

#### Required for Both Workflows:
- **Google Gemini API** (or OpenAI)
  - Get key: https://ai.google.dev/
  - n8n credential name: `google-gemini-api`

- **Supabase/PostgreSQL**
  - Connection string
  - n8n credential name: `supabase-api` or `postgres-db`

- **Gmail SMTP** (for notifications)
  - App password
  - n8n credential name: `gmail-smtp`

#### Additional for Enterprise Workflow:
- **Qdrant Vector Database**
  - URL: `http://localhost:6333` or cloud instance
  - API key if required
  - Collections needed: `resume_data`, `company_research`, `job_applications`

- **Apify** (for advanced scraping)
  - API token from https://apify.com/
  - n8n credential name: `apify-api`

### Step 3: Configure Job Sources

#### Update Search Parameters:
Edit the workflow and configure job search keywords:

```javascript
// In Apify/HTTP nodes, update:
{
  "searches": [
    "Senior Software Engineer",
    "Full Stack Developer",
    "Backend Engineer Python"
  ],
  "locations": [
    "Remote",
    "San Francisco, CA",
    "New York, NY"
  ],
  "filters": {
    "experienceLevel": ["SENIOR", "MID_SENIOR"],
    "jobType": ["FULL_TIME"],
    "remote": true
  }
}
```

### Step 4: Upload Your Resume

#### For Gemini Workflow:
Store resume text in environment variable:
```env
USER_RESUME="Your full resume text here..."
```

#### For OpenAI/Memory Workflow:
Trigger the Resume Upload webhook:
```bash
curl -X POST https://your-n8n.com/webhook/resume-upload \
  -H "Content-Type: application/json" \
  -d '{
    "resume_text": "Your resume...",
    "skills": ["Python", "React", "AWS"],
    "experience_years": 5,
    "education": "BS Computer Science"
  }'
```

### Step 5: Set Application Threshold

Configure minimum relevance score (default: 70):

```javascript
// In "Filter (Gemini)" node:
if (relevanceScore < 70) {
  return null; // Skip application
}
```

### Step 6: Activate Workflow
1. Click "Active" toggle in top-right
2. Set schedule: Every 4 hours (or custom)
3. Save workflow

---

## 🎯 How It Works

### Gemini Workflow Flow:
```
Schedule Trigger (Every 4 hours)
    ↓
┌─────────── Fetch Jobs (Parallel) ───────────┐
│                                              │
├─ Indeed Scraper                              │
├─ LinkedIn Scraper                            │
├─ Upwork Scraper                              │
├─ Glassdoor Scraper                           │
└─ Adzuna API                                  │
    ↓                                          │
Merge & Deduplicate                            │
    ↓                                          │
AI Evaluation (Gemini):                        │
├─ Score Resume Match (0-100)                  │
├─ Generate Reasoning                          │
└─ Decision: Apply? (Score >= 70)              │
    ↓                                          │
If YES:                                        │
├─ Tailor Resume (Gemini)                      │
├─ Generate Cover Letter (Gemini)              │
└─ Submit Application                          │
    ↓                                          │
Log to Database:                               │
├─ Supabase (applications table)               │
├─ Google Sheets (tracking)                    │
└─ Gmail Notification                          │
```

### OpenAI/Memory Workflow Flow:
```
Resume Upload → Parse → Embed → Store in Qdrant
                                       ↓
Company Research → Scrape → Analyze → Store in Qdrant
                                       ↓
Schedule Trigger → Fetch Jobs → Vector Search (Duplicates)
                                       ↓
ATS Scoring (GPT-4o) → Decision Node → Apply?
                                       ↓
If Score >= 60 AND shouldApply = true:
    ↓
Store in Qdrant + PostgreSQL
    ↓
Update Dashboard
```

---

## 📊 Database Schema

### Applications Table
```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_title TEXT NOT NULL,
  company_name TEXT NOT NULL,
  platform TEXT, -- 'LinkedIn', 'Indeed', etc.
  status TEXT DEFAULT 'Applied', -- 'Applied', 'Screening', 'Interview', 'Offer', 'Rejected', 'Ghosted'
  applied_at TIMESTAMP DEFAULT NOW(),
  relevance_score INTEGER, -- 0-100
  job_url TEXT,
  job_description TEXT,
  tailored_resume TEXT,
  cover_letter TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_applied_at ON applications(applied_at DESC);
CREATE INDEX idx_applications_company ON applications(company_name);
```

---

## 🧪 Testing

### Manual Test Execution:
1. Open workflow in n8n
2. Click "Execute Workflow"
3. Check execution log
4. Verify data in database:
```sql
SELECT * FROM applications
ORDER BY applied_at DESC
LIMIT 10;
```

### Test with Sample Job:
```bash
curl -X POST https://your-n8n.com/webhook/job-search \
  -H "Content-Type: application/json" \
  -d '{
    "test_mode": true,
    "sample_job": {
      "title": "Senior Software Engineer",
      "company": "Tech Corp",
      "description": "Looking for Python expert...",
      "url": "https://example.com/job/123"
    }
  }'
```

---

## ⚙️ Configuration Options

### Adjust Search Frequency:
```javascript
// In Schedule Trigger node:
cronExpression: "0 */4 * * *"  // Every 4 hours
cronExpression: "0 9,17 * * *" // 9 AM and 5 PM
cronExpression: "0 */2 * * *"  // Every 2 hours (aggressive)
```

### Customize AI Prompts:
Edit Gemini/GPT nodes to adjust scoring criteria:
```javascript
// Example: Prioritize remote roles
"Scoring criteria:
1. Remote work: +20 points
2. Tech stack match: +30 points
3. Experience level: +20 points
4. Company culture: +15 points
5. Compensation range: +15 points"
```

### Filter by Location:
```javascript
// Add filter node after merge:
if (!job.isRemote && !allowedLocations.includes(job.location)) {
  return null;
}
```

---

## 📈 Performance Optimization

### Reduce API Costs:
- Use Gemini 2.0 Flash (cheaper than GPT-4)
- Cache job descriptions for 24 hours
- Limit job fetches to 50 per source

### Improve Match Quality:
- Update resume regularly
- Refine search keywords
- Adjust relevance score threshold
- Add negative keywords filter

### Scale Up:
- Use Qdrant for deduplication
- Enable parallel processing
- Add more job sources
- Implement retry logic

---

## 🚨 Troubleshooting

### Issue: No jobs found
**Solutions:**
- Broaden search keywords
- Check API credentials
- Verify job source endpoints
- Test with manual API calls

### Issue: All jobs rejected (low scores)
**Solutions:**
- Lower relevance threshold temporarily
- Update resume to match market demands
- Check AI prompt for bias
- Review scoring criteria

### Issue: Duplicate applications
**Solutions:**
- Enable Qdrant vector search
- Add company name to dedup check
- Implement 30-day lookback window
- Check exact URL matching

### Issue: API rate limits exceeded
**Solutions:**
- Reduce fetch frequency
- Add delay between requests
- Upgrade API plans
- Implement exponential backoff

---

## 📚 Resources

- [Gemini API Docs](https://ai.google.dev/docs)
- [Apify Scrapers](https://apify.com/store)
- [Qdrant Documentation](https://qdrant.tech/documentation/)
- [n8n Workflow Best Practices](https://docs.n8n.io/workflows/best-practices/)

---

## 🔄 Changelog

### v1.0.0 (2026-01-31)
- Initial release
- Gemini-based workflow
- OpenAI memory workflow
- 5 job source integrations
- Duplicate detection
- ATS optimization

---

**Questions?** See main README or open an issue.
