# Deployment Guide

Complete guide for deploying TaskManager to production.

## Quick Deploy to Vercel

### Step 1: Prepare Repository

\`\`\`bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: TaskManager application"
\`\`\`

### Step 2: Push to GitHub

1. Create a new repository on GitHub
2. Add remote:
\`\`\`bash
git remote add origin https://github.com/your-username/task-manager.git
git branch -M main
git push -u origin main
\`\`\`

### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "Add New Project"
4. Select your repository
5. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./ (default)
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
6. Add Environment Variables:
   - `JWT_SECRET`: Generate a secure key
   - `NEXT_PUBLIC_API_URL`: Your production URL
7. Click "Deploy"

## Production Environment Setup

### Environment Variables

Create `.env.production.local`:

\`\`\`env
# Security
JWT_SECRET=your-production-secret-key-here
NEXT_PUBLIC_API_URL=https://your-domain.com

# Database (optional, for real database integration)
DATABASE_URL=postgresql://user:password@host:port/database

# File Storage (optional)
BLOB_READ_WRITE_TOKEN=your-blob-token

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-google-analytics-id
\`\`\`

### Database Integration

#### Option 1: PostgreSQL (Recommended)

1. **Setup Database**
   - Use Vercel Postgres, AWS RDS, or any PostgreSQL provider
   - Create a new database

2. **Install Package**
\`\`\`bash
npm install @neondatabase/serverless
\`\`\`

3. **Update lib/db.ts**
\`\`\`typescript
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

// Replace in-memory storage with SQL queries
export async function createProject(project) {
  await sql`
    INSERT INTO projects (id, name, description, client_id, lead_developer_id, status, start_date, due_date, budget)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
  `;
  return project;
}

// ... implement other methods
\`\`\`

#### Option 2: MongoDB

1. **Setup Cluster**
   - Create MongoDB Atlas account
   - Create a new cluster

2. **Install Package**
\`\`\`bash
npm install mongodb
\`\`\`

3. **Update lib/db.ts** with MongoDB connection

### File Storage Setup

#### Option 1: Vercel Blob (Easiest)

1. **Enable Blob Storage**
   - In Vercel dashboard, go to Storage tab
   - Create new Blob store

2. **Install SDK**
\`\`\`bash
npm install @vercel/blob
\`\`\`

3. **Update file-upload component**
\`\`\`typescript
import { put } from '@vercel/blob';

export async function uploadFile(file: File) {
  const blob = await put(file.name, file, {
    access: 'public',
  });
  return blob.url;
}
\`\`\`

#### Option 2: AWS S3

1. **Setup S3 Bucket**
   - Create AWS account
   - Create S3 bucket with public access

2. **Configure Credentials**
\`\`\`env
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_S3_BUCKET=your-bucket-name
AWS_REGION=us-east-1
\`\`\`

3. **Install SDK**
\`\`\`bash
npm install @aws-sdk/client-s3
\`\`\`

### Email Notifications

#### Using Resend (Recommended for Vercel)

1. **Sign Up**
   - Create account at [resend.com](https://resend.com)
   - Get API key

2. **Install Package**
\`\`\`bash
npm install resend
\`\`\`

3. **Create Email Service**
\`\`\`typescript
// lib/email.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendNotificationEmail(to: string, subject: string, message: string) {
  await resend.emails.send({
    from: 'noreply@taskmanager.com',
    to,
    subject,
    html: message,
  });
}
\`\`\`

### Security Hardening

1. **Update Authentication**
   - Implement password hashing (bcrypt)
   - Add rate limiting
   - Setup 2FA

2. **CORS Configuration**
\`\`\`typescript
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  return response;
}
\`\`\`

3. **Enable HTTPS**
   - Automatic with Vercel

4. **API Rate Limiting**
\`\`\`bash
npm install next-rate-limit
\`\`\`

## Monitoring & Logging

### Sentry Integration (Error Tracking)

1. **Sign Up**
   - Create account at [sentry.io](https://sentry.io)

2. **Install Package**
\`\`\`bash
npm install @sentry/nextjs
\`\`\`

3. **Configure**
\`\`\`typescript
// sentry.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
\`\`\`

### Analytics (Performance Monitoring)

- Enable Vercel Analytics in dashboard
- Setup Google Analytics
- Configure custom events tracking

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

\`\`\`yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        run: npm run test
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
\`\`\`

## Performance Optimization

1. **Enable Image Optimization**
\`\`\`typescript
// next.config.mjs
export default {
  images: {
    domains: ['your-domain.com'],
  },
};
\`\`\`

2. **Setup CDN**
   - Vercel provides automatic CDN
   - Configure cache headers

3. **Database Query Optimization**
   - Add indexes on frequently queried columns
   - Implement query caching

## Backup & Disaster Recovery

1. **Database Backups**
   - Enable automatic backups
   - Test restore procedures monthly

2. **Code Backup**
   - Multiple git remotes
   - Regular backup to external storage

## Post-Deployment Checklist

- [ ] Test all features in production
- [ ] Verify SSL certificate
- [ ] Check Analytics dashboard
- [ ] Monitor error tracking (Sentry)
- [ ] Verify email delivery
- [ ] Test file uploads
- [ ] Confirm notifications working
- [ ] Performance benchmarking
- [ ] Security scan
- [ ] User acceptance testing

## Scaling Considerations

- Load testing with k6 or Artillery
- Database connection pooling
- API rate limiting
- Cache strategy optimization
- CDN optimization
- Auto-scaling configuration

## Rollback Procedure

\`\`\`bash
# If deployment has issues:
vercel rollback
\`\`\`

Or manually redeploy previous version from Vercel dashboard.

## Support & Troubleshooting

- Check Vercel deployment logs
- Monitor application errors in Sentry
- Review database query performance
- Analyze user feedback
- Regular security audits

---

For additional support, contact the development team or visit [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
