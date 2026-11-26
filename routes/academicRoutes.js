const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  getClasses,
  createClass,
  deleteClass,
  getSubjects,
  createSubject,
  deleteSubject,
  getTimeTable,
  createTimeTableSlot,
  deleteTimeTableSlot,
  getNotices,
  createNotice,
  deleteNotice,
} = require('../controllers/academicController');

const { protect, authorize } = require('../middleware/authMiddleware');

// Public or Student-viewable routes (can be accessed with token or for demo)
// If token is provided, protects and allows students to view; admin to modify.

// --- Dashboard Stats ---
router.get('/stats', getDashboardStats);

// --- Teachers ---
router.route('/teachers')
  .get(getTeachers)
  .post(protect, authorize('admin'), createTeacher);

router.route('/teachers/:id')
  .put(protect, authorize('admin'), updateTeacher)
  .delete(protect, authorize('admin'), deleteTeacher);

// --- Classes ---
router.route('/classes')
  .get(getClasses)
  .post(protect, authorize('admin'), createClass);

router.route('/classes/:id')
  .delete(protect, authorize('admin'), deleteClass);

// --- Subjects ---
router.route('/subjects')
  .get(getSubjects)
  .post(protect, authorize('admin'), createSubject);

router.route('/subjects/:id')
  .delete(protect, authorize('admin'), deleteSubject);

// --- Time Table ---
router.route('/timetable')
  .get(getTimeTable)
  .post(protect, authorize('admin'), createTimeTableSlot);

router.route('/timetable/:id')
  .delete(protect, authorize('admin'), deleteTimeTableSlot);

// --- Notices ---
router.route('/notices')
  .get(getNotices)
  .post(protect, authorize('admin'), createNotice);

router.route('/notices/:id')
  .delete(protect, authorize('admin'), deleteNotice);

module.exports = router;
