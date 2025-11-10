# TaskManager - Developer-Client Collaboration Platform

A full-stack task management system designed for seamless collaboration between developers, clients, and administrators. Built with Next.js, TypeScript, and modern web technologies.

## Features

### Core Functionality
- **Project Management** - Create, manage, and track projects with budgets and timelines
- **Task Management** - Full CRUD operations with priority levels and status tracking
- **Role-Based Access Control** - Admin, Developer, and Client roles with appropriate permissions
- **Time Tracking** - Log work hours and monitor project resource allocation
- **File Uploads** - Attach documents and resources to tasks
- **Comments & Collaboration** - Real-time comments and task discussions
- **Notifications System** - Real-time alerts for task updates, assignments, and comments
- **Kanban Board** - Visual task management with drag-and-drop interface
- **Analytics Dashboard** - Comprehensive project and team performance metrics

### User Roles

**Admin**
- Full system access
- User management
- Project creation and oversight
- System configuration

**Developer**
- View assigned projects
- Manage tasks and time tracking
- Submit work and log hours
- Collaborate via comments

**Client**
- View project progress
- Submit tasks and requirements
- Monitor project status
- Receive notifications

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js Server Actions, Route Handlers
- **Authentication**: JWT-based authentication
- **Database**: In-memory storage (mock), easily integrable with PostgreSQL/MongoDB
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Git

### Local Development

1. **Clone the repository**
\`\`\`bash
git clone <repository-url>
cd task-manager
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. **Run the development server**
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. **Open browser**
Navigate to `http://localhost:3000`

### Default Credentials

For testing purposes, use these demo credentials:

**Admin Account**
- Email: `admin@taskmanager.com`
- Password: `password123`

**Developer Account**
- Email: `dev@taskmanager.com`
- Password: `password123`

**Client Account**
- Email: `client@example.com`
- Password: `password123`

## Project Structure

\`\`\`
task-manager/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Login page
│   ├── api/
│   │   └── auth/
│   │       └── route.ts        # Authentication endpoint
│   ├── dashboard/
│   │   └── page.tsx            # Main dashboard
│   ├── admin/
│   │   └── page.tsx            # Admin panel
│   ├── projects/
│   │   ├── [id]/
│   │   │   ├── page.tsx        # Project detail
│   │   │   └── kanban/
│   │   │       └── page.tsx    # Kanban view
│   │   └── page.tsx            # Projects list
│   ├── tasks/
│   │   ├── [id]/
│   │   │   └── page.tsx        # Task detail
│   │   └── page.tsx            # Tasks list
│   ├── analytics/
│   │   └── page.tsx            # Analytics dashboard
│   └── actions.ts              # Server actions
│
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── login-form.tsx          # Login/signup form
│   ├── navbar.tsx              # Navigation bar
│   ├── project-list.tsx        # Projects grid
│   ├── task-card.tsx           # Task card component
│   ├── kanban-board.tsx        # Kanban board
│   ├── time-log-form.tsx       # Time tracking form
│   ├── file-upload.tsx         # File upload component
│   ├── attachments-list.tsx    # Attachments display
│   ├── comments-section.tsx    # Comments thread
│   ├── notifications-panel.tsx # Notifications UI
│   ├── analytics-dashboard.tsx # Analytics view
│   ├── protected-route.tsx     # Auth wrapper
│   └── ...
│
├── lib/
│   ├── types.ts                # TypeScript types
│   ├── db.ts                   # Database layer
│   ├── auth.ts                 # Authentication utilities
│   ├── utils.ts                # Helper functions
│   └── ...
│
├── public/                     # Static assets
├── app/globals.css             # Global styles
├── next.config.mjs             # Next.js config
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
└── README.md                   # This file
\`\`\`

## API Routes

### Authentication
- `POST /api/auth` - Login/Signup endpoint

### Database
The system uses in-memory storage by default. To integrate with a real database:

1. Update `lib/db.ts` to connect to PostgreSQL, MongoDB, or another database
2. Replace mock operations with real queries
3. Update environment variables

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
\`\`\`bash
git add .
git commit -m "Deploy to Vercel"
git push origin main
\`\`\`

2. **Connect to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Configure environment variables (if needed)
- Click "Deploy"

### Environment Variables

Create a `.env.local` file for local development:

\`\`\`env
# Authentication
NEXT_PUBLIC_API_URL=http://localhost:3000
JWT_SECRET=your-secret-key-here

# Optional: Database (when integrating real DB)
DATABASE_URL=postgresql://user:password@host:port/database

# Optional: File Storage
STORAGE_BUCKET=your-bucket-name
\`\`\`

### Production Checklist

- [ ] Replace JWT_SECRET with a secure key
- [ ] Integrate real database (PostgreSQL/MongoDB)
- [ ] Setup file storage (AWS S3, Vercel Blob, etc.)
- [ ] Configure email notifications (SendGrid, Resend)
- [ ] Setup CI/CD pipeline
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Setup monitoring and logging
- [ ] Performance optimization and caching
- [ ] Security audit

## Features Deep Dive

### Authentication & Authorization
- JWT-based authentication with 7-day expiration
- Role-based access control (RBAC)
- Protected routes with ProtectedRoute component
- Secure logout and token management

### Project Management
- Create projects with budget tracking
- Assign clients and lead developers
- Track project status and timelines
- View project analytics and progress

### Task Management
- Create tasks within projects
- Set priority levels (Low, Medium, High, Urgent)
- Assign tasks to developers
- Track task status through workflow
- Add descriptions and due dates

### Time Tracking
- Log work hours on tasks
- Track actual vs estimated hours
- View time logs with descriptions
- Project-level time analysis

### Collaboration
- Comments on tasks
- Real-time notifications
- File attachments
- Activity tracking
- Team communication

### Analytics & Reporting
- Project completion rates
- Task distribution by priority and status
- Overdue task tracking
- Team workload analysis
- Performance metrics

### Kanban Board
- Visual task management
- Drag-and-drop interface
- Status-based columns
- Quick task overview

## Performance Optimization

- Server-side rendering (SSR) for initial page load
- Client-side state management for fast interactions
- Lazy loading for large task lists
- Caching of frequently accessed data
- Image optimization and compression

## Security Considerations

- Input validation on all forms
- CSRF protection via Next.js
- Secure password handling (hash in production)
- SQL injection prevention (using parameterized queries in real DB)
- XSS protection via React's built-in sanitization
- Rate limiting (implement in production)
- Environment variable protection

## Troubleshooting

### Login Issues
- Verify credentials match (see Default Credentials above)
- Clear browser localStorage: `localStorage.clear()`
- Check browser console for errors

### Tasks Not Loading
- Ensure user is logged in
- Verify database connection
- Check browser network tab

### Notifications Not Appearing
- Confirm browser notifications are enabled
- Check browser console for errors
- Refresh the page

### File Upload Issues
- Verify file size is reasonable
- Check storage configuration
- Ensure write permissions

## Future Enhancements

- Real-time collaboration with WebSockets
- Email notifications
- Advanced reporting and export
- Mobile application
- API documentation and SDK
- Integration marketplace
- Custom workflows
- Team calendars
- Budget management
- Risk assessment tools
- Automated testing and CI/CD
- Performance monitoring

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact the development team
- Check documentation at /docs

## Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI Components from [shadcn/ui](https://ui.shadcn.com)
- Styling with [Tailwind CSS](https://tailwindcss.com)
- Icons from system resources

---

**Version**: 1.0.0  
**Last Updated**: November 2025
