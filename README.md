# AI JobFlowCX Dashboard

A comprehensive job search automation dashboard with AI-powered workflows for job seekers.

## Features

- **Job Search Automation**: Multi-platform job scraping and application tracking
- **Recruiter Inquiry Management**: AI-powered sentiment analysis and auto-response
- **Authority Content Generation**: Automated LinkedIn content creation
- **Career Forecasting**: Pipeline analytics and offer predictions
- **Outreach Automation**: Personalized DM campaigns

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: n8n Workflows
- **AI**: OpenAI GPT-4, Google Gemini
- **Database**: PostgreSQL, Qdrant (Vector DB)
- **Hosting**: AWS Amplify
- **CI/CD**: GitHub Actions

## Prerequisites

- Node.js 20+
- npm or yarn
- AWS Account
- n8n Instance

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# n8n Configuration
VITE_N8N_WEBHOOK_URL=your_n8n_webhook_url
VITE_N8N_API_KEY=your_n8n_api_key

# AI APIs
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_OPENAI_API_KEY=your_openai_api_key

# Database
VITE_POSTGRES_URL=your_postgres_connection_string
VITE_QDRANT_URL=your_qdrant_url
```

## n8n Workflows

This project includes 6 pre-built n8n workflows:

1. **Job Search (OpenAI Memory)** - Complete job application automation
2. **Job Search (Gemini)** - Alternative with Google Gemini
3. **Recruiter Inquiry Agent** - Multi-channel inbox management
4. **Authority Content Agent** - LinkedIn content generation
5. **Forecasting Agent** - Career pipeline analytics
6. **Outreach DM Agent** - Personalized networking automation

Workflows are located in `n8n/workflows/` directory.

## Deployment

### AWS Amplify with GitHub Actions

This project uses GitHub Actions for automated CI/CD deployment to AWS Amplify.

#### Setup Steps

1. **Create AWS Amplify App**
   ```bash
   aws amplify create-app --name ai-jobflowcx-dashboard
   ```

2. **Add GitHub Secrets** (Settings → Secrets → Actions)
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `AWS_REGION` (e.g., us-east-1)
   - `AMPLIFY_APP_ID`

3. **Push to GitHub** - Deployment will trigger automatically

## Project Structure

```
ai-jobflowcx-dashboard/
├── .github/workflows/        # GitHub Actions CI/CD
├── n8n/workflows/           # n8n workflow JSON files
├── public/                  # Static assets
├── src/                    # React application source
├── amplify.yml             # AWS Amplify build config
└── vite.config.js          # Vite configuration
```

## License

MIT
