# AI Resume Shortlisting Web Application

A full-stack web application that uses AI to analyze and shortlist resumes based on job descriptions. Built with React, Node.js, Express, MongoDB, and AI-powered resume analysis.

## Features

### For Recruiters
- 📤 **Resume Upload**: Drag-and-drop interface for PDF/DOCX resumes
- 🤖 **AI Analysis**: Automatic skill extraction and job matching
- 📊 **Smart Dashboard**: View all resumes with match scores and analytics
- 🎯 **Match Scoring**: AI-powered scoring based on job descriptions
- 📈 **Analytics**: Visual charts showing resume statistics and trends
- 🔍 **Filtering & Sorting**: Filter by status, sort by score or date
- 💼 **Job Management**: Create and manage job postings
- ✅ **Status Management**: Shortlist, reject, or mark as interviewed

### For Candidates
- 👤 **Profile Management**: View and manage account information
- 📧 **Email Notifications**: Get notified about application status

### Security Features
- 🔐 **JWT Authentication**: Secure token-based authentication
- 🔒 **Password Hashing**: Bcrypt password encryption
- 🛡️ **Protected Routes**: Role-based access control
- 🔑 **Secure API**: CORS and Helmet security middleware

## Tech Stack

### Frontend
- **React** - UI framework
- **React Router DOM** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **PDF-Parse** - PDF text extraction
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/resume-shortlist?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. The `.env` file is already created with:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Initialize Tailwind CSS:
```bash
npx tailwindcss init -p
```

5. Start the React app:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Running Both Servers

### Option 1: Separate Terminals
Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm start
```

### Option 2: Using Concurrently (Optional)
Install concurrently in the root directory:
```bash
npm install -g concurrently
```

Create a script to run both:
```bash
concurrently "cd server && npm run dev" "cd client && npm start"
```

## MongoDB Setup

1. Create a free MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user with username and password
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to the `.env` file

## Usage Guide

### For Recruiters

1. **Sign Up**: Create an account with role "Recruiter"
2. **Login**: Access your dashboard
3. **Create Job**: Add job postings with descriptions
4. **Upload Resume**: Upload candidate resumes (PDF/DOCX)
5. **Analyze**: Provide job description for AI analysis
6. **Review**: Check match scores and AI suggestions
7. **Shortlist**: Update candidate status (Shortlist/Reject/Interviewed)
8. **Analytics**: View dashboard analytics and charts

### For Candidates

1. **Sign Up**: Create an account with role "Candidate"
2. **Login**: Access your profile
3. **View Profile**: See your account information

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Resume Management
- `POST /api/resume/upload` - Upload resume (Recruiter only)
- `POST /api/resume/analyze/:id` - Analyze resume (Recruiter only)
- `GET /api/resume` - Get all resumes (Recruiter only)
- `GET /api/resume/:id` - Get single resume
- `PUT /api/resume/:id/status` - Update resume status (Recruiter only)
- `DELETE /api/resume/:id` - Delete resume (Recruiter only)

### Job Management
- `POST /api/job` - Create job (Recruiter only)
- `GET /api/job` - Get all jobs (Recruiter only)
- `GET /api/job/:id` - Get single job
- `PUT /api/job/:id` - Update job (Recruiter only)
- `DELETE /api/job/:id` - Delete job (Recruiter only)

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard analytics (Recruiter only)
- `GET /api/analytics/admin` - Get admin analytics (Admin only)

## AI Analysis Features

The application uses a custom AI analysis system that:

1. **Extracts Skills**: Identifies technical and soft skills from resumes
2. **Keyword Matching**: Compares resume keywords with job description
3. **Cosine Similarity**: Calculates semantic similarity between texts
4. **Match Scoring**: Generates a 0-100% match score
5. **AI Suggestions**: Provides recommendations based on analysis

## Project Structure

```
ai-resume-shortlist/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions (API)
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── .env               # Environment variables
│   └── package.json
│
├── server/                # Node.js backend
│   ├── config/           # Configuration files
│   ├── middleware/       # Custom middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   ├── uploads/          # Uploaded files
│   ├── .env              # Environment variables
│   ├── .env.example      # Example env file
│   ├── server.js         # Entry point
│   └── package.json
│
└── README.md             # This file
```

## Security Best Practices

- ✅ Passwords are hashed with bcrypt
- ✅ JWT tokens for authentication
- ✅ Protected routes with middleware
- ✅ CORS configuration
- ✅ Helmet for security headers
- ✅ Input validation
- ✅ Environment variables for secrets
- ✅ Role-based access control

## Future Enhancements

- 🔄 Real-time notifications with Socket.io
- 📧 Email integration for candidate updates
- 🌐 Advanced NLP for better resume parsing
- 📱 Mobile app version
- 🔍 Advanced search and filters
- 📊 More detailed analytics
- 💾 Cloud storage integration (AWS S3/Cloudinary)
- 🤖 Integration with OpenAI GPT for better analysis

## Troubleshooting

### Common Issues

**MongoDB Connection Error:**
- Check your MongoDB URI in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify database user credentials

**CORS Error:**
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in client `.env`

**File Upload Error:**
- Check file size (max 5MB)
- Ensure uploads directory exists
- Verify file type (PDF/DOCX only)

**Tailwind CSS not working:**
- Run `npx tailwindcss init -p`
- Ensure tailwind.config.js is configured
- Check that @tailwind directives are in index.css

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using React, Node.js, and AI**
