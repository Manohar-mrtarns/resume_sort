# 🎯 START HERE - AI Resume Shortlisting App

## ⚡ Quick Start (Choose One Method)

### Method 1: Run Both Servers Separately (Recommended for Windows)

**Terminal 1 - Backend:**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm install
npm start
```

### Method 2: Run Both Together (Requires concurrently)
```bash
npm install
npm run install-all
npm run dev
```

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- ✅ **Node.js** installed (v14 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB Atlas** account (free) - [Sign Up](https://www.mongodb.com/cloud/atlas)
- ✅ **Git** (optional) - [Download](https://git-scm.com/)
- ✅ A code editor like VS Code

## 🔧 Initial Setup (One-Time)

### 1. MongoDB Setup (5 minutes)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Create a database user:
   - Username: `resumeapp`
   - Password: `resumeapp123` (or your choice)
5. Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)
6. Connect → Connect your application → Copy connection string

### 2. Backend Configuration

Create `server/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb+srv://resumeapp:resumeapp123@cluster0.xxxxx.mongodb.net/resume-shortlist?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-change-in-production-12345
JWT_EXPIRE=7d
NODE_ENV=development
```

**Replace** the MongoDB URI with your actual connection string from step 1.

### 3. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

## 🚀 Running the Application

### Start Backend (Terminal 1)
```bash
cd server
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected: cluster0.xxxxx.mongodb.net
```

### Start Frontend (Terminal 2)
```bash
cd client
npm start
```

Browser will automatically open at http://localhost:3000

## 🎓 First Time User Guide

### Step 1: Create Recruiter Account
1. Open http://localhost:3000
2. Click **"Sign Up"**
3. Fill in details:
   - Name: Your Name
   - Email: your@email.com
   - Password: password123
   - Role: **Recruiter** ⭐
   - Company: Your Company
4. Click **"Sign Up"**

### Step 2: Explore Dashboard
- You'll be redirected to the Dashboard
- See analytics cards (Total Resumes, Match Score, etc.)
- View empty state with "Upload Resume" button

### Step 3: Upload First Resume
1. Click **"Upload Resume"** or **"+ Upload Resume"**
2. Drag & drop a PDF resume (or click to browse)
3. Fill in:
   - Candidate Name
   - Email
   - Phone (optional)
4. **Optional but Recommended:** Paste a job description
5. Click **"Upload & Analyze"**

### Step 4: View Analysis
- See AI-generated match score (0-100%)
- Review extracted skills
- Read AI suggestions
- Change status (Shortlist/Reject/Interviewed)

### Step 5: Create Job Posting
1. Go to **"Jobs"** tab
2. Click **"+ Create Job"**
3. Fill in job details
4. Add required skills (comma-separated)
5. Click **"Create Job"**

## 📊 Features Overview

### Dashboard
- 📈 Analytics cards with key metrics
- 📊 Charts showing status distribution
- 🔍 Filter resumes by status
- 📅 Sort by date or match score

### Resume Upload
- 📤 Drag & drop interface
- 📄 PDF/DOCX support (max 5MB)
- 🤖 Automatic AI analysis
- ⚡ Instant skill extraction

### AI Analysis
- 🎯 Match score calculation
- 💡 Smart suggestions
- 🔍 Keyword matching
- 📝 Skill extraction

### Job Management
- 💼 Create job postings
- 📋 Track applicants
- ✏️ Edit/delete jobs
- 📊 View applicant stats

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:**
- Check MongoDB URI in `server/.env`
- Ensure IP is whitelisted (0.0.0.0/0)
- Verify username/password

### Issue: "Port 5000 already in use"
**Solution:**
- Change PORT in `server/.env` to 5001
- Update `REACT_APP_API_URL` in `client/.env` to http://localhost:5001/api

### Issue: "Module not found" errors
**Solution:**
```bash
cd server
rm -rf node_modules package-lock.json
npm install

cd ../client
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tailwind CSS not working
**Solution:**
- Ensure `tailwind.config.js` exists in client folder
- Check `@tailwind` directives in `src/index.css`
- Restart development server

### Issue: CORS errors
**Solution:**
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in `client/.env`
- Verify CORS is enabled in `server/server.js`

## 📁 Project Structure

```
ai-resume-shortlist/
├── client/              # React Frontend
│   ├── src/
│   │   ├── pages/      # All page components
│   │   ├── components/ # Reusable components
│   │   ├── context/    # Auth context
│   │   └── utils/      # API utilities
│   └── .env            # Frontend config
│
├── server/              # Node.js Backend
│   ├── routes/         # API routes
│   ├── models/         # Database models
│   ├── middleware/     # Auth middleware
│   ├── utils/          # AI analysis
│   └── .env            # Backend config
│
└── README.md           # Full documentation
```

## 🎨 Sample Data for Testing

### Sample Job Description
```
We are looking for a Senior Full Stack Developer with 5+ years of experience.

Required Skills:
- JavaScript, React, Node.js
- MongoDB, Express.js
- REST API development
- Git, Agile methodologies
- Strong problem-solving skills

Responsibilities:
- Build scalable web applications
- Collaborate with cross-functional teams
- Write clean, maintainable code
- Participate in code reviews
```

### Sample Resume Content
You can use any PDF resume, but it should contain:
- Candidate name and contact info
- Skills section
- Work experience
- Education

## 🔐 Security Notes

- ✅ Passwords are hashed with bcrypt
- ✅ JWT tokens for authentication
- ✅ Protected API routes
- ✅ CORS enabled
- ✅ Helmet security headers
- ⚠️ Change JWT_SECRET in production
- ⚠️ Use environment-specific MongoDB URIs

## 📱 Responsive Design

The app works on:
- 💻 Desktop (1920px+)
- 💻 Laptop (1366px+)
- 📱 Tablet (768px+)
- 📱 Mobile (375px+)

## 🎯 Next Steps

1. ✅ Set up MongoDB
2. ✅ Configure environment variables
3. ✅ Install dependencies
4. ✅ Start both servers
5. ✅ Create recruiter account
6. ✅ Upload test resume
7. ✅ Explore features
8. 🚀 Deploy to production (optional)

## 💡 Pro Tips

- Use Chrome DevTools for debugging
- Keep both terminals open while developing
- Test with real resumes for better results
- Use detailed job descriptions for accurate AI analysis
- Check browser console for any errors

## 📞 Support

If you encounter issues:
1. Check this guide first
2. Review error messages in terminal
3. Check browser console (F12)
4. Verify all environment variables
5. Ensure MongoDB is accessible

## 🎉 You're Ready!

Open http://localhost:3000 and start shortlisting resumes with AI!

---

**Questions?** Check the full README.md for detailed documentation.
