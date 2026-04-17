# Node.js REST API with CI/CD

## Endpoints
- `GET /health`
- `GET /heath`  
- `GET /`

## Local setup
```bash
npm install
npm test
npm start
```

## Docker
Build:
```bash
docker build -t nodejs-rest-api-cicd:latest .
```

Run:
```bash
docker run -p 3000:3000 nodejs-rest-api-cicd:latest
```

## GitHub Actions CI/CD
This repository includes a single workflow at:
`.github/workflows/ci-cd.yml`

It will:
1. Install dependencies
2. Run tests
3. Build the Docker image
4. Push the image to Docker Hub
5. Trigger a deployment hook for your cloud platform

### Required GitHub Secrets
- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
- `DOCKERHUB_REPO`  
  Example: `yourname/nodejs-rest-api-cicd`
- `DEPLOY_HOOK_URL`  
  Example: Render deploy hook, Railway deploy webhook, or any HTTP deploy endpoint

## Suggested git flow
```bash
git init
git add .
git commit -m "This is the new CI/CD pipeline for CA2"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
