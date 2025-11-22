# Complete Setup Guide - Treasury Calculator

This guide will walk you through **everything** you need to put this project on GitHub and run it on any local computer.

---

## 📦 Part 1: Putting Your Project on GitHub

### Step 1: Create a GitHub Account (if needed)

1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Follow the steps to create your account

### Step 2: Create a New Repository

1. **Create New Repository on GitHub**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `treasury-calculator`
   - Description: "Premium full-stack Treasury Calculator with glassmorphism UI"
   - Choose Public or Private
   - **DON'T** check "Initialize with README" (we already have one)
   - Click "Create repository"

### Step 3: Push Your Code to GitHub

1. **Open Terminal/Command Prompt in Your Project Folder**
   ```bash
   cd /path/to/treasury-calculator
   ```

2. **Initialize Git and Push**
   ```bash
   # Initialize git (if not already initialized)
   git init
   
   # Add all files
   git add .
   
   # Make first commit
   git commit -m "Initial commit - Treasury Calculator"
   
   # Add your GitHub repository as remote
   git remote add origin https://github.com/YOUR-USERNAME/treasury-calculator.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

3. **Enter Your GitHub Credentials** when prompted

✅ **Done!** Your code is now on GitHub at: `https://github.com/YOUR-USERNAME/treasury-calculator`

---

**Alternative:** If you're using VS Code, you can also use the built-in Git features:
- Click the Source Control icon
- Click "Publish to GitHub"
- Follow the prompts

---

## 💻 Part 2: Running Locally on ANY Computer

### Prerequisites (Install These First)

1. **Install Node.js 20 or higher**
   - **Windows**: 
     - Download from [nodejs.org](https://nodejs.org/)
     - Run the installer (.msi file)
     - Check installation: Open Command Prompt and type `node --version`
   
   - **Mac**: 
     - Download from [nodejs.org](https://nodejs.org/)
     - Or use Homebrew: `brew install node@20`
     - Check installation: Open Terminal and type `node --version`
   
   - **Linux (Ubuntu/Debian)**:
     ```bash
     curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
     sudo apt-get install -y nodejs
     node --version
     ```

2. **Install Git** (for cloning the repository)
   - **Windows**: Download from [git-scm.com](https://git-scm.com/download/win)
   - **Mac**: Already installed, or `brew install git`
   - **Linux**: `sudo apt-get install git`

---

### Step-by-Step Local Setup

#### Step 1: Clone the Repository

Open Terminal (Mac/Linux) or Command Prompt (Windows):

```bash
# Navigate to where you want the project
cd ~/Documents  # or C:\Users\YourName\Documents on Windows

# Clone from GitHub
git clone https://github.com/YOUR-USERNAME/treasury-calculator.git

# Go into the project folder
cd treasury-calculator
```

#### Step 2: Install Dependencies

```bash
npm install
```

This will take 2-3 minutes and download all required packages.

#### Step 3: Set Up the Database

You have **2 options** - choose ONE:

##### **Option A: Free Cloud Database (Recommended - No Installation)**

1. Go to [Neon.tech](https://neon.tech)
2. Click "Sign Up" (free forever)
3. Sign up with GitHub/Google/Email
4. Click "Create Project"
   - Name: `treasury-calculator`
   - Region: Choose closest to you
   - Click "Create Project"
5. **Copy the connection string** - it looks like:
   ```
   postgresql://username:password@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
6. Create a `.env` file in your project root:
   ```bash
   # On Mac/Linux
   touch .env
   
   # On Windows
   type nul > .env
   ```
7. Open `.env` in any text editor and add:
   ```env
   DATABASE_URL=postgresql://your-connection-string-here
   ```

##### **Option B: Local PostgreSQL (Requires Installation)**

1. **Install PostgreSQL**:
   - **Windows**: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
   - **Mac**: `brew install postgresql@15`
   - **Linux**: `sudo apt-get install postgresql postgresql-contrib`

2. **Start PostgreSQL**:
   - **Windows**: PostgreSQL service starts automatically
   - **Mac**: `brew services start postgresql@15`
   - **Linux**: `sudo systemctl start postgresql`

3. **Create Database**:
   ```bash
   # Mac/Linux
   createdb treasury_calculator
   
   # Windows (open psql first)
   psql -U postgres
   CREATE DATABASE treasury_calculator;
   \q
   ```

4. Create `.env` file:
   ```env
   DATABASE_URL=postgresql://localhost/treasury_calculator
   ```

#### Step 4: Create Database Tables

```bash
npm run db:push
```

You should see: "✔ Everything is in sync"

If you see a warning about data loss, run:
```bash
npm run db:push --force
```

#### Step 5: Start the Application

```bash
npm run dev
```

You should see:
```
[express] serving on port 5000
Database already seeded
```

#### Step 6: Open in Browser

Open your browser and go to:
```
http://localhost:5000
```

#### Step 7: Login

Use these demo credentials:
- **Regular User**: 
  - Username: `user1`
  - Password: `password123`

- **Admin User**: 
  - Username: `admin`
  - Password: `admin123`

---

## 🎉 You're Done!

The application is now running on your local computer at `http://localhost:5000`

---

## 🔄 Running It Again Later

After you've set it up once, to run it again:

1. Open Terminal/Command Prompt
2. Navigate to project:
   ```bash
   cd path/to/treasury-calculator
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open browser to `http://localhost:5000`

---

## 🛠️ Troubleshooting

### "Port 5000 is already in use"

**Solution**: Kill the process using port 5000

**Mac/Linux**:
```bash
lsof -ti:5000 | xargs kill -9
```

**Windows**:
```cmd
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### "Cannot find module" errors

**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Database connection failed"

**Solutions**:
1. Check your `.env` file exists and has `DATABASE_URL`
2. For Neon.tech: Make sure connection string is correct
3. For local PostgreSQL: Make sure PostgreSQL is running
   - Mac: `brew services start postgresql@15`
   - Linux: `sudo systemctl start postgresql`
   - Windows: Check Services for "postgresql" service

### "Table doesn't exist" errors

**Solution**: Push schema again
```bash
npm run db:push --force
```

### Login not working

**Solution**: The database seeds automatically. If it didn't:
```bash
# Restart the dev server
npm run dev
```

---

## 📁 What's in the Project

```
treasury-calculator/
├── .env                    # Your environment variables (NOT in GitHub)
├── .env.example           # Template for .env file
├── .gitignore            # Files Git should ignore
├── README.md             # Project overview
├── SETUP_GUIDE.md        # This file!
├── package.json          # Dependencies and scripts
├── client/               # Frontend (React)
│   └── src/
│       ├── components/   # UI components
│       ├── pages/       # Application pages
│       └── App.tsx      # Main app
├── server/              # Backend (Express)
│   ├── routes.ts       # API endpoints
│   └── db-storage.ts   # Database operations
└── shared/             # Code shared between frontend/backend
    └── schema.ts       # Database schema
```

---

## 🚀 Next Steps

1. **Customize it**: Change colors, add features, make it yours!
2. **Deploy it**: 
   - **Vercel**: Connect GitHub repo and deploy
   - **Railway**: Deploy with one click
   - **Netlify**: Automatic deployments from GitHub
3. **Share it**: Send your GitHub link to friends!

---

## 💡 Tips

- **Always commit changes**: 
  ```bash
  git add .
  git commit -m "Description of changes"
  git push
  ```

- **Pull latest changes** (if working on multiple computers):
  ```bash
  git pull
  ```

- **See what changed**:
  ```bash
  git status
  ```

---

## 🆘 Need Help?

1. Check this guide first
2. Read error messages carefully
3. Google the exact error message
4. Check [GitHub Issues](https://github.com/YOUR-USERNAME/treasury-calculator/issues)

---

**Happy Coding! 🎉**
