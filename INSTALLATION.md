# Installation Guide

## System Requirements

- Node.js 18.x or higher
- npm 9.x or higher (or yarn/pnpm)
- 2GB RAM minimum
- 500MB disk space

## Step-by-Step Installation

### 1. Clone Repository

\`\`\`bash
# Clone the repository
git clone https://github.com/your-username/task-manager.git

# Navigate to project
cd task-manager
\`\`\`

### 2. Install Dependencies

\`\`\`bash
# Using npm
npm install

# Or using yarn
yarn install

# Or using pnpm
pnpm install
\`\`\`

### 3. Setup Environment

Create `.env.local` in project root:

\`\`\`env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000

# JWT Secret (use any random string for development)
JWT_SECRET=dev-secret-key-change-in-production
\`\`\`

### 4. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Server will start at `http://localhost:3000`

### 5. Test Application

1. Open browser: `http://localhost:3000`
2. Login with demo credentials:
   - Email: `dev@taskmanager.com`
   - Password: `password123`
3. Explore dashboard and features

## Build for Production

\`\`\`bash
# Build optimized version
npm run build

# Run production build locally (optional)
npm run start
\`\`\`

## Docker Installation (Optional)

### 1. Create Dockerfile

\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
\`\`\`

### 2. Build Docker Image

\`\`\`bash
docker build -t task-manager:latest .
\`\`\`

### 3. Run Container

\`\`\`bash
docker run -p 3000:3000 task-manager:latest
\`\`\`

## Troubleshooting Installation

### Issue: Port 3000 already in use

Solution:
\`\`\`bash
# Use different port
PORT=3001 npm run dev

# Or kill process on port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
\`\`\`

### Issue: Module not found errors

Solution:
\`\`\`bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Issue: Build fails

Solution:
\`\`\`bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
\`\`\`

### Issue: Permission denied errors (macOS/Linux)

Solution:
\`\`\`bash
chmod +x node_modules/.bin/*
\`\`\`

## Development Tools

### Install ESLint (Optional)

\`\`\`bash
npm install --save-dev eslint eslint-config-next
\`\`\`

### Install Prettier (Optional)

\`\`\`bash
npm install --save-dev prettier
\`\`\`

### VS Code Extensions (Recommended)

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin
- Prettier - Code formatter
- ESLint
- Thunder Client (for API testing)

## Next Steps

1. Read [README.md](README.md) for feature overview
2. Check [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
3. Explore source code structure
4. Run local development server
5. Start customizing for your needs

## Getting Help

- Check documentation in project
- Review code comments
- Search existing issues on GitHub
- Contact development team

---

**Estimated Setup Time**: 5-10 minutes
