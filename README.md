# Treasury Calculator

A premium full-stack financial management platform with real-time interest calculations, comprehensive reporting, and elegant glassmorphism UI.

## Features

### 🎨 Premium UI/UX
- **Glassmorphism Design**: Beautiful frosted glass panels with backdrop blur effects
- **Dark/Light Themes**: Seamless theme switching with persistent preferences
- **Framer Motion Animations**: Smooth page transitions and micro-interactions
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Interactive Charts**: Real-time data visualization with Chart.js and Recharts
- **Balance Trend Charts**: Visualize balance changes over time with animated line charts
- **Spending Categories**: Interactive doughnut charts showing expense breakdown
- **Confetti Celebrations**: Delightful success animations for achievements
- **Premium Toast Notifications**: Beautiful toast notifications for user feedback

### 👤 User Features
- **Dashboard**: View current balance, daily interest earned, and monthly totals
- **Interactive Charts**: Daily interest trends and account distribution
- **Transaction History**: Complete transaction log with advanced filtering and search
- **Account Details**: Comprehensive account information with premium visualizations
  - Balance trend line chart (7-day history)
  - Spending categories doughnut chart
  - Real-time transaction search
  - Transaction type filtering (All/Credit/Debit)
  - **PDF Export**: Download account statements with one click
- **Reports**: Monthly, quarterly, and overdue reports with CSV export

### 👨‍💼 Admin Features
- **Admin Dashboard**: Overview of all accounts, users, and system metrics
- **Account Management**: Create, edit, and manage user accounts
- **Interest Rate Manager**: Configure interest rates for different account types
- **Automated Calculations**: Trigger daily interest calculations and month-end credits
- **Analytics**: Real-time statistics and performance metrics
- **Email Templates**: Preview responsive email templates

### 🔐 Security & Authentication
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: BCrypt password encryption
- **Protected Routes**: Role-based access control
- **Token Interceptors**: Automatic token injection and renewal

### 💰 Financial Features
- **Daily Interest Calculation**: Automatic daily interest accrual
- **Month-End Processing**: Automated monthly interest crediting with tax deduction
- **Multiple Account Types**: Support for Savings, Current, and Fixed Deposit accounts
- **Transaction Tracking**: Complete audit trail of all transactions
- **Interest Rate Management**: Flexible interest rate configuration

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for blazing-fast development
- **TailwindCSS** for utility-first styling
- **shadcn/ui** component library
- **Framer Motion** for animations
- **React Query (TanStack Query)** for data fetching
- **Axios** for HTTP requests
- **Chart.js & react-chartjs-2** for interactive charts
- **Recharts** for additional data visualization
- **Wouter** for routing
- **date-fns** for date manipulation
- **html2canvas & jsPDF** for PDF export
- **react-confetti** for celebration animations
- **react-hot-toast** for toast notifications

### Backend
- **Express.js** with TypeScript
- **PostgreSQL** with Drizzle ORM for persistent data storage
- **Neon Serverless** for database hosting
- **JWT** for authentication
- **BCrypt** for password hashing
- **Zod** for validation

## Quick Start

### Prerequisites
- **Node.js 20+** installed ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js)
- **PostgreSQL** database (free cloud option recommended)

### 5-Minute Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/treasury-calculator.git
   cd treasury-calculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Database** (Choose ONE option)

   **🌟 Option A: Free Cloud Database (Recommended)**
   - Visit [Neon.tech](https://neon.tech) → Sign up (free)
   - Create a project → Copy the connection string
   - Create `.env` file in project root:
     ```env
     DATABASE_URL=postgresql://username:password@host/dbname
     ```

   **💻 Option B: Local PostgreSQL**
   - Install PostgreSQL on your machine
   - Create database: `createdb treasury_calculator`
   - Create `.env` file:
     ```env
     DATABASE_URL=postgresql://localhost/treasury_calculator
     ```

4. **Create database tables**
   ```bash
   npm run db:push
   ```

5. **Start the application**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   - Navigate to [http://localhost:5000](http://localhost:5000)
   - Login with demo credentials:
     - User: `user1` / `password123`
     - Admin: `admin` / `admin123`

✅ **Done!** The app automatically seeds demo data on first run.

---

### 📖 Need More Details?

See **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** for:
- Step-by-step GitHub setup
- Detailed local installation for Windows/Mac/Linux
- Troubleshooting common issues
- Running on any computer

## Demo Credentials

### User Account
- **Username**: \`user1\`
- **Password**: \`password123\`

### Admin Account
- **Username**: \`admin\`
- **Password**: \`admin123\`

## Project Structure

\`\`\`
treasury-calculator/
├── client/                  # Frontend application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── ui/        # shadcn UI components
│   │   │   ├── glass-card.tsx
│   │   │   ├── metric-card.tsx
│   │   │   ├── chart-card.tsx
│   │   │   ├── app-sidebar.tsx
│   │   │   ├── topbar.tsx
│   │   │   └── ...
│   │   ├── pages/         # Application pages
│   │   │   ├── login.tsx
│   │   │   ├── register.tsx
│   │   │   ├── dashboard.tsx
│   │   │   ├── admin-dashboard.tsx
│   │   │   ├── interest-rates.tsx
│   │   │   ├── account-details.tsx
│   │   │   ├── reports.tsx
│   │   │   └── email-templates.tsx
│   │   ├── lib/           # Utilities and configurations
│   │   │   ├── queryClient.ts
│   │   │   ├── auth-context.tsx
│   │   │   ├── theme-provider.tsx
│   │   │   └── utils.ts
│   │   ├── App.tsx        # Main application component
│   │   └── main.tsx       # Application entry point
│   └── index.html         # HTML template
├── server/                 # Backend application
│   ├── routes.ts          # API routes and controllers
│   ├── storage.ts         # In-memory storage implementation
│   ├── app.ts             # Express app configuration
│   └── index-dev.ts       # Development server entry
├── shared/                 # Shared types and schemas
│   └── schema.ts          # TypeScript types and Zod schemas
├── package.json           # Project dependencies
├── tailwind.config.ts     # TailwindCSS configuration
├── vite.config.ts         # Vite configuration
└── README.md              # This file
\`\`\`

## API Endpoints

### Authentication
- \`POST /api/auth/login\` - User login
- \`POST /api/auth/register\` - User registration

### Accounts
- \`GET /api/accounts\` - Get all accounts (admin) or user's account
- \`GET /api/accounts/current\` - Get current user's account
- \`GET /api/accounts/:id\` - Get specific account
- \`POST /api/accounts\` - Create new account (admin only)
- \`GET /api/accounts/:id/transactions\` - Get account transactions

### Transactions
- \`GET /api/transactions/recent\` - Get recent transactions

### Interest
- \`GET /api/interest/daily\` - Get daily interest logs
- \`POST /api/interest/daily-calc\` - Run daily interest calculation (admin only)
- \`POST /api/interest/month-end-credit\` - Run month-end credit (admin only)

### Admin
- \`GET /api/admin/stats\` - Get admin statistics
- \`GET /api/admin/interest-rates\` - Get all interest rates
- \`POST /api/admin/interest-rates\` - Create interest rate
- \`PUT /api/admin/interest-rates/:id\` - Update interest rate
- \`DELETE /api/admin/interest-rates/:id\` - Delete interest rate

### Reports
- \`GET /api/reports?type=monthly|quarterly|overdue\` - Get reports

## Features in Detail

### Interest Calculation
The system supports three account types, each with different interest rates:
- **Savings Account**: 3.50% annual interest
- **Current Account**: 1.25% annual interest
- **Fixed Deposit**: 5.00% annual interest

Interest is calculated daily using the formula:
\`\`\`
Daily Interest = (Balance × Annual Rate / 100) / 365
\`\`\`

### Month-End Processing
At month-end, the system:
1. Calculates total interest earned for the month
2. Deducts 10% tax
3. Credits net interest to account balance
4. Creates transaction record
5. Generates monthly summary

### Reports & Analytics
- **Monthly Reports**: Interest summary for the current month
- **Quarterly Reports**: Aggregated quarterly performance
- **Overdue Reports**: Accounts requiring attention
- **CSV Export**: Download reports in CSV format
- **PDF Export**: Generate beautiful PDF account statements with one click
- **Interactive Charts**: Visualize trends with animated line and doughnut charts
- **Advanced Filtering**: Search and filter transactions by type (credit/debit) and description

## Development

### Available Scripts

- \`npm run dev\` - Start development server (frontend + backend)
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build

### Environment Variables

Create a `.env` file in the project root (see `.env.example`):

**Required:**
- `DATABASE_URL` - PostgreSQL connection string

**Optional:**
- `SESSION_SECRET` - JWT signing secret (auto-generated if not provided)
- `VITE_API_URL` - API base URL (defaults to same origin)

Example `.env`:
```env
DATABASE_URL=postgresql://user:password@host:5432/dbname
SESSION_SECRET=your-random-secret-key-change-in-production
```

## Running Locally (Completely Independent)

**Yes!** The application is 100% self-contained and runs perfectly on your local machine:

### What You Need
1. Node.js 20+ installed
2. A PostgreSQL database (free options below)

### Setup Steps
1. Download/clone the code
2. Run `npm install`
3. Get a free database:
   - **Neon** (https://neon.tech) - Free PostgreSQL, zero config
   - **Supabase** (https://supabase.com) - Free tier available
   - **Local PostgreSQL** - Install on your machine
4. Add DATABASE_URL to `.env` file
5. Run `npm run db:push` (creates tables)
6. Run `npm run dev` (starts app on localhost:5000)

That's it! Everything runs on your machine - 100% self-contained and portable.

## Production Deployment

The application can be deployed to any Node.js hosting platform:

1. **Vercel/Netlify/Railway** (Recommended)
   - Connect your Git repository
   - Add `DATABASE_URL` environment variable
   - Deploy with one click

2. **Heroku/DigitalOcean/AWS**
   - Push your code to their platform
   - Set `DATABASE_URL` environment variable
   - Run `npm run build` and start the server

3. **Any VPS or Cloud Server**
   - Clone your repository
   - Run `npm install`
   - Set environment variables
   - Run `npm run build` and `npm start`

## Database Management

The application uses PostgreSQL for data persistence. The database is automatically seeded with demo data on first run.

### Database Schema Management

To update the database schema after modifying \`shared/schema.ts\`:

\`\`\`bash
npm run db:push
\`\`\`

If you encounter data-loss warnings, use:

\`\`\`bash
npm run db:push --force
\`\`\`

### Database Tools

You can use any PostgreSQL client to view and manage your database:
- **pgAdmin** - Full-featured database management
- **DBeaver** - Universal database tool
- **TablePlus** - Modern database GUI
- **psql** - Command-line interface

## Email Templates

The application includes two responsive HTML email templates:

1. **Account Created Email**
   - Welcome message
   - Username and temporary password
   - Login instructions

2. **Monthly Interest Credit Email**
   - Interest amount breakdown
   - Tax deduction details
   - New account balance
   - Transaction confirmation

View templates at \`/emails\` (admin access required)

## Security Considerations

- Passwords are hashed using BCrypt with 10 salt rounds
- JWT tokens expire after 7 days
- Protected routes require valid authentication
- Admin routes require admin role
- Input validation using Zod schemas
- SQL injection prevention (when using database)

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

This is a demo project showcasing modern full-stack development practices. Feel free to fork and customize for your needs.

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ using React, TypeScript, and modern web technologies**
