const express = require('express');
const router = express.Router();
const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

const { protect, authorize } = require('../middleware/authMiddleware');

// All student routes require valid JWT authentication
router.use(protect);

// GET /api/students - accessible by Admin and Student
// POST /api/students - accessible ONLY by Admin
router
  .route('/')
  .get(getStudents)
  .post(authorize('admin'), createStudent);

// GET /api/students/:id - accessible by Admin and Student
// PUT /api/students/:id - accessible ONLY by Admin
// DELETE /api/students/:id - accessible ONLY by Admin
router
  .route('/:id')
  .get(getStudentById)
  .put(authorize('admin'), updateStudent)
  .delete(authorize('admin'), deleteStudent);

module.exports = router;
