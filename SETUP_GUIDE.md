# Quick Setup Guide - AI Resume Shortlisting App

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 2: Configure Backend Environment
Create a `.env` file in the `server` folder:
```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/resume-shortlist?retryWrites=true&w=majority
JWT_SECRET=my-super-secret-jwt-key-12345
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:** Replace `MONGODB_URI` with your actual MongoDB connection string.

### Step 3: Start Backend Server
```bash
npm run dev
```
✅ Backend should now be running on http://localhost:5000

### Step 4: Install Frontend Dependencies
Open a new terminal:
```bash
cd client
npm install
```

### Step 5: Start Frontend
```bash
npm start
```
✅ Frontend should now be running on http://localhost:3000

## 📝 MongoDB Setup (Free)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (Free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database user password
7. Paste it in your `.env` file as `MONGODB_URI`

**Example:**
```
mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/resume-shortlist?retryWrites=true&w=majority
```

## 🎯 First Time Usage

### Create a Recruiter Account
1. Open http://localhost:3000
2. Click "Sign Up"
3. Fill in your details
4. Select role: **Recruiter**
5. Click "Sign Up"

### Upload Your First Resume
1. Go to Dashboard
2. Click "Upload Resume"
3. Drag & drop a PDF resume
4. Fill in candidate details
5. (Optional) Paste a job description for AI analysis
6. Click "Upload & Analyze"

## 🔧 Troubleshooting

### Backend won't start?
- ✅ Check if MongoDB URI is correct
- ✅ Ensure port 5000 is not in use
- ✅ Run `npm install` in server folder

### Frontend won't start?
- ✅ Check if port 3000 is not in use
- ✅ Run `npm install` in client folder
- ✅ Ensure backend is running first

### Can't connect to MongoDB?
- ✅ Whitelist your IP in MongoDB Atlas (Network Access)
- ✅ Check username/password in connection string
- ✅ Ensure database user has read/write permissions

### Tailwind CSS not working?
- ✅ Ensure tailwind.config.js exists
- ✅ Check that @tailwind directives are in src/index.css
- ✅ Restart the development server

## 📦 What's Included

### Backend (server/)
- ✅ Express.js REST API
- ✅ MongoDB with Mongoose
- ✅ JWT Authentication
- ✅ File upload with Multer
- ✅ PDF parsing
- ✅ AI resume analysis
- ✅ Security middleware (Helmet, CORS)

### Frontend (client/)
- ✅ React 18
- ✅ React Router v6
- ✅ Tailwind CSS
- ✅ Framer Motion animations
- ✅ Recharts for analytics
- ✅ Toast notifications
- ✅ Responsive design

## 🎨 Features

- 📤 Drag & drop resume upload
- 🤖 AI-powered resume analysis
- 📊 Analytics dashboard with charts
- 🎯 Match score calculation
- 💼 Job posting management
- 🔐 Secure authentication
- 📱 Fully responsive design
- ⚡ Real-time status updates

## 🔑 Default Test Credentials

After signing up, you can create test accounts:

**Recruiter Account:**
- Email: recruiter@test.com
- Password: password123
- Role: Recruiter

**Candidate Account:**
- Email: candidate@test.com
- Password: password123
- Role: Candidate

## 📚 API Endpoints

### Authentication
- POST `/api/auth/signup` - Register
- POST `/api/auth/login` - Login
- GET `/api/auth/me` - Get current user

### Resumes
- POST `/api/resume/upload` - Upload resume
- POST `/api/resume/analyze/:id` - Analyze resume
- GET `/api/resume` - Get all resumes
- GET `/api/resume/:id` - Get single resume
- PUT `/api/resume/:id/status` - Update status
- DELETE `/api/resume/:id` - Delete resume

### Jobs
- POST `/api/job` - Create job
- GET `/api/job` - Get all jobs
- GET `/api/job/:id` - Get single job
- PUT `/api/job/:id` - Update job
- DELETE `/api/job/:id` - Delete job

### Analytics
- GET `/api/analytics/dashboard` - Dashboard stats
- GET `/api/analytics/admin` - Admin stats

## 🚀 Production Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables
2. Deploy server folder
3. Ensure MongoDB URI is production database

### Frontend (Vercel/Netlify)
1. Update `REACT_APP_API_URL` to production backend URL
2. Run `npm run build`
3. Deploy build folder

## 💡 Tips

- Use Chrome DevTools to debug
- Check browser console for errors
- Monitor backend logs in terminal
- Test with different PDF resumes
- Try various job descriptions for better AI analysis

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review error messages in terminal
- Ensure all dependencies are installed
- Verify environment variables are set correctly

---

**Happy Recruiting! 🎉**
