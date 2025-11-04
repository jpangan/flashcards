# Deployment Guide

This guide covers deploying both the Next.js app (Vercel) and Ollama service (Google Cloud Run).

## Architecture

```
┌─────────────────────┐         ┌─────────────────────┐
│  Next.js App        │  HTTP   │  Ollama Service     │
│  (Vercel)           │ ───────>│  (Google Cloud Run) │
│  - UI & API routes  │  API    │  - Runs LLM models  │
│  - File uploads     │         │  - Inference only   │
└─────────────────────┘         └─────────────────────┘
```

## Part 1: Deploy Ollama Service to Google Cloud Run

### Prerequisites

1. Google Cloud SDK installed: https://cloud.google.com/sdk/docs/install
2. Docker installed
3. Google Cloud project created
4. Billing enabled (Cloud Run requires billing)

### Steps

1. **Navigate to the Ollama service directory:**
```bash
cd ../ollama-flashcards-service
```

2. **Authenticate with Google Cloud:**
```bash
gcloud auth login
gcloud auth configure-docker
```

3. **Set your project:**
```bash
gcloud config set project YOUR_PROJECT_ID
```

4. **Enable required APIs:**
```bash
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

5. **Deploy the service:**
```bash
chmod +x deploy.sh
./deploy.sh YOUR_PROJECT_ID us-central1
```

Or manually:
```bash
# Build and push Docker image
docker build -f Dockerfile.with-models -t gcr.io/YOUR_PROJECT_ID/ollama-flashcards-service:latest .
docker push gcr.io/YOUR_PROJECT_ID/ollama-flashcards-service:latest

# Deploy to Cloud Run
gcloud run deploy ollama-flashcards-service \
  --image gcr.io/YOUR_PROJECT_ID/ollama-flashcards-service:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 11434 \
  --memory 4Gi \
  --cpu 2 \
  --timeout 3600 \
  --min-instances 0 \
  --max-instances 10 \
  --set-env-vars OLLAMA_HOST=0.0.0.0
```

6. **Get your service URL:**
```bash
gcloud run services describe ollama-flashcards-service \
  --region us-central1 \
  --format 'value(status.url)'
```

Save this URL - you'll need it for the Next.js app configuration.

### Testing the Ollama Service

```bash
curl https://YOUR_SERVICE_URL/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama3.2",
    "prompt": "Hello, how are you?",
    "stream": false
  }'
```

## Part 2: Deploy Next.js App to Vercel

### Prerequisites

1. Vercel account (free tier works)
2. GitHub repository with your code

### Steps

1. **Install dependencies:**
```bash
cd /Users/jpangan/Development/flashcards
npm install
```

2. **Push to GitHub:**
```bash
git add .
git commit -m "Add dynamic flashcard generation with Ollama"
git push origin main
```

3. **Deploy to Vercel:**

   Option A: Via Vercel Dashboard
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

   Option B: Via Vercel CLI
   ```bash
   vercel
   ```

4. **Configure Environment Variables:**

   In Vercel Dashboard → Your Project → Settings → Environment Variables:

   Add:
   ```
   OLLAMA_URL=https://ollama-flashcards-service-xyz-uc.a.run.app
   ```

   (Use the URL from Part 1, Step 6)

   For all environments (Production, Preview, Development)

5. **Redeploy:**
   - Vercel will automatically redeploy when you add environment variables
   - Or manually trigger: Settings → Deployments → Redeploy

## Part 3: Local Development Setup

1. **Start Ollama locally (optional for testing):**
```bash
ollama serve
ollama pull llama3.2
```

2. **Create `.env.local` file:**
```bash
cp .env.local.example .env.local
```

3. **Update `.env.local`:**
```env
OLLAMA_URL=http://localhost:11434
```

4. **Install dependencies:**
```bash
npm install
```

5. **Run development server:**
```bash
npm run dev
```

## Cost Optimization

### Cloud Run Settings

- **min-instances: 0** - Scales to zero when not used (saves money)
- **max-instances: 10** - Prevents runaway costs
- **memory: 4Gi** - Sufficient for llama3.2, increase for larger models
- **cpu: 2** - Good balance for inference speed vs cost

### Expected Costs

- **Vercel**: Free tier covers most Next.js apps
- **Cloud Run**: ~$0.10 per 100,000 requests + compute time
  - Example: 1000 flashcard generations/month ≈ $2-5

## Troubleshooting

### Cold Start Issues

If experiencing long cold starts (10-30 seconds):
- Set `--min-instances 1` in deploy.sh (costs more but faster)
- Or accept cold starts and show loading states in UI

### CORS Issues

If Cloud Run blocks requests from Vercel:
- Cloud Run should allow all origins by default with `--allow-unauthenticated`
- If issues persist, check Cloud Run logs

### Model Not Found

If model isn't pulled during startup:
```bash
gcloud run services exec ollama-flashcards-service -- ollama pull llama3.2
```

### Timeout Issues

If requests timeout:
- Increase `--timeout` value (max 3600 seconds)
- Consider streaming responses for better UX

## Monitoring

### View Cloud Run Logs:
```bash
gcloud run services logs read ollama-flashcards-service --region us-central1
```

### View Vercel Logs:
- Vercel Dashboard → Your Project → Deployments → Click on deployment → View Function Logs

## Next Steps

1. Test the full flow: Upload a document → Generate flashcards
2. Monitor costs in Google Cloud Console
3. Adjust Cloud Run settings based on usage patterns
4. Consider adding more models or optimizing prompts

