# Windows Setup Guide - Treasury Calculator

## ✅ What's Fixed for Windows

This codebase is now **100% Windows-compatible** with the following fixes:

1. ✅ **Server binding fixed**: Changed from `0.0.0.0` to `127.0.0.1` (IPv4)
2. ✅ **Admin reports bug fixed**: Handles accounts without users properly
3. ✅ **All Replit references removed**: Clean, platform-independent code
4. ✅ **Proper .gitignore**: Excludes all Replit-specific files

---

## 🚀 Quick Start (Windows 10/11)

### Prerequisites

1. **Node.js 20+** - Download from [nodejs.org](https://nodejs.org/)
2. **Git** - Download from [git-scm.com](https://git-scm.com/download/win)

Verify installation:
```cmd
node --version
npm --version
git --version
```

---

## 📦 Installation Steps

### Step 1: Clone from GitHub

```cmd
cd C:\
mkdir Projects
cd Projects
git clone https://github.com/YOUR-USERNAME/treasury-calculator.git
cd treasury-calculator
```

### Step 2: Install Dependencies

```cmd
npm install
```

This takes 2-3 minutes.

### Step 3: Set Up Database (FREE)

1. **Go to [Neon.tech](https://neon.tech)** and create a free account
2. **Create a new project** named `treasury-calculator`
3. **Copy the connection string** (looks like `postgresql://user:pass@host/db`)

### Step 4: Create .env File

**Create the file:**
```cmd
type nul > .env
notepad .env
```

**Add this content:**
```env
DATABASE_URL=your-neon-connection-string-here
```

**Example:**
```env
DATABASE_URL=postgresql://user123:pass456@ep-cool-moon-123.us-east-2.aws.neon.tech/neondb
```

Save and close Notepad.

### Step 5: Initialize Database

```cmd
npm run db:push
```

You should see: ✅ "Everything is in sync"

### Step 6: Start the Application

```cmd
npm run dev
```

You should see:
```
[express] serving on port 5000
Database already seeded
```

### Step 7: Open in Browser

Go to: `http://localhost:5000`

---

## 🔑 Login Credentials

**Regular User:**
- Username: `user1`
- Password: `password123`

**Admin User:**
- Username: `admin`
- Password: `admin123`

---

## ⚠️ IMPORTANT: Avoid OneDrive Folders!

**DO NOT** place the project in these locations:
- ❌ `C:\Users\YourName\Desktop\...` (OneDrive synced)
- ❌ `C:\Users\YourName\Documents\...` (often OneDrive synced)

**USE** this location instead:
- ✅ `C:\Projects\treasury-calculator` (NOT synced - works perfectly)

**Why?** OneDrive folders use a virtual filesystem that blocks socket operations, causing `ENOTSUP` errors.

---

## 🛠️ Common Issues & Fixes

### "Port 5000 already in use"

Kill the process and restart:
```cmd
netstat -ano | findstr :5000
taskkill /PID <number> /F
npm run dev
```

### "Cannot find module"

Reinstall dependencies:
```cmd
rmdir /S node_modules
del package-lock.json
npm install
```

### "Database connection failed"

Check your `.env` file:
1. Make sure it exists in the project root
2. Verify `DATABASE_URL` is correct
3. Test the connection string in Neon dashboard

---

## 🎯 All Features Work on Windows

✅ **User Features:**
- Dashboard with charts
- Transaction history
- Account details with PDF export
- Reports with CSV export

✅ **Admin Features:**
- Admin dashboard
- Account management
- Interest rate configuration
- Daily interest calculation
- Month-end processing
- Email templates

✅ **Visual Effects:**
- Glassmorphism UI
- Animated backgrounds
- Gradient orbs
- Smooth transitions

---

## 📁 Project Structure

```
treasury-calculator/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # UI components
│   │   └── lib/           # Utilities
├── server/                # Backend Express app
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Database layer
│   └── app.ts             # Server configuration
├── shared/                # Shared types
│   └── schema.ts          # Database schema
├── .env                   # Environment variables (create this)
├── package.json           # Dependencies
└── README.md              # Documentation
```

---

## 🔄 Daily Usage

After the first setup, to run the app:

1. Open Command Prompt (cmd)
2. Navigate to project:
   ```cmd
   cd C:\Projects\treasury-calculator
   ```
3. Start the app:
   ```cmd
   npm run dev
   ```
4. Open browser: `http://localhost:5000`

---

## 🌐 Pushing to GitHub

### First Time Setup

```cmd
cd C:\Projects\treasury-calculator
git init
git add .
git commit -m "Initial commit - Treasury Calculator"
git remote add origin https://github.com/YOUR-USERNAME/treasury-calculator.git
git branch -M main
git push -u origin main
```

### Updating Later

```cmd
git add .
git commit -m "Description of changes"
git push
```

---

## ✅ What's Safe to Share

**✅ CAN share on GitHub:**
- All code files
- README.md, SETUP_GUIDE.md
- Configuration files
- Everything except secrets

**❌ NEVER share (already protected by .gitignore):**
- `.env` file (your database password)
- `node_modules/` folder
- `.replit` file
- `replit.nix` file

---

## 🎉 Success Checklist

After setup, verify:
- [ ] Server starts without errors
- [ ] You can login as `user1` / `password123`
- [ ] Dashboard shows charts and data
- [ ] Admin login works (`admin` / `admin123`)
- [ ] Admin can create accounts
- [ ] Reports page loads without errors
- [ ] Visual effects are working

---

## 💡 Pro Tips

1. **Use VS Code** for editing (free from [code.visualstudio.com](https://code.visualstudio.com/))
2. **Keep your .env secret** - Never commit it to GitHub
3. **Commit often** - Save your work regularly
4. **Test on multiple browsers** - Chrome, Edge, Firefox

---

## 📞 Need Help?

Check these files in the project:
- `README.md` - Complete feature list
- `SETUP_GUIDE.md` - Detailed setup instructions
- `PROJECT.md` - Technical architecture

---

**Last Updated:** November 22, 2024
**Status:** ✅ Ready for Windows 10/11
