const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const seedData = require('./seed');
const Student = require('./models/Student');
const Teacher = require('./models/Teacher');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Request logger for debugging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/academic', require('./routes/academicRoutes'));
// Convenience aliases so both /api/academic/teachers and /api/teachers work
app.use('/api', require('./routes/academicRoutes'));

// Welcome root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to the Student Management System API',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
      },
      students: {
        getAll: 'GET /api/students (Supports: city, department, minMarks, minAge, maxAge, sortBy, order)',
        getById: 'GET /api/students/:id',
        create: 'POST /api/students (Admin only)',
        update: 'PUT /api/students/:id (Admin only)',
        delete: 'DELETE /api/students/:id (Admin only)',
      },
    },
  });
});

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Resource not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Application Error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Auto-seed sample campus data when running against an empty database
  const [studentCount, teacherCount] = await Promise.all([
    Student.countDocuments(),
    Teacher.countDocuments(),
  ]);
  if (studentCount === 0 && teacherCount === 0) {
    console.log('[Startup] Empty database detected. Seeding initial campus records...');
    await seedData();
  }

  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` Student Management System API is running on port ${PORT}`);
    console.log(` Base URL: http://localhost:${PORT}`);
    console.log(` MongoDB URI: ${process.env.MONGO_URI}`);
    console.log(`=======================================================`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
