const Teacher = require('../models/Teacher');
const ClassModel = require('../models/Class');
const Subject = require('../models/Subject');
const TimeTable = require('../models/TimeTable');
const Notice = require('../models/Notice');
const Student = require('../models/Student');

// --- DASHBOARD STATS ---
const getDashboardStats = async (req, res) => {
  try {
    const studentCount = await Student.countDocuments();
    const teacherCount = await Teacher.countDocuments();
    const classCount = await ClassModel.countDocuments();
    const subjectCount = await Subject.countDocuments();
    const noticeCount = await Notice.countDocuments();

    // Calculate average marks
    const students = await Student.find({}, 'marks department');
    const totalMarks = students.reduce((acc, curr) => acc + (curr.marks || 0), 0);
    const avgMarks = students.length > 0 ? (totalMarks / students.length).toFixed(1) : 0;

    // Department distribution
    const deptDistribution = {};
    students.forEach((s) => {
      const dept = s.department || 'General';
      deptDistribution[dept] = (deptDistribution[dept] || 0) + 1;
    });

    const recentNotices = await Notice.find().sort({ createdAt: -1 }).limit(5);

    return res.status(200).json({
      success: true,
      data: {
        studentCount,
        teacherCount,
        classCount,
        subjectCount,
        noticeCount,
        avgMarks,
        deptDistribution,
        recentNotices,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// --- TEACHERS ---
const getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: teachers.length, data: teachers });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.create(req.body);
    return res.status(201).json({ success: true, message: 'Teacher added successfully', data: teacher });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const updateTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!teacher) return res.status(404).json({ success: false, message: 'Teacher not found' });
    return res.status(200).json({ success: true, message: 'Teacher updated successfully', data: teacher });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) return res.status(404).json({ success: false, message: 'Teacher not found' });
    return res.status(200).json({ success: true, message: 'Teacher deleted successfully' });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// --- CLASSES ---
const getClasses = async (req, res) => {
  try {
    const classes = await ClassModel.find().sort({ name: 1 });
    return res.status(200).json({ success: true, count: classes.length, data: classes });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createClass = async (req, res) => {
  try {
    const newClass = await ClassModel.create(req.body);
    return res.status(201).json({ success: true, message: 'Class created successfully', data: newClass });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteClass = async (req, res) => {
  try {
    await ClassModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: 'Class deleted successfully' });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// --- SUBJECTS ---
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().sort({ code: 1 });
    return res.status(200).json({ success: true, count: subjects.length, data: subjects });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createSubject = async (req, res) => {
  try {
    const subject = await Subject.create(req.body);
    return res.status(201).json({ success: true, message: 'Subject created successfully', data: subject });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: 'Subject deleted successfully' });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// --- TIME TABLE ---
const getTimeTable = async (req, res) => {
  try {
    const { day, className } = req.query;
    const filter = {};
    if (day) filter.day = day;
    if (className) filter.className = className;

    const schedule = await TimeTable.find(filter).sort({ day: 1, period: 1 });
    return res.status(200).json({ success: true, count: schedule.length, data: schedule });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createTimeTableSlot = async (req, res) => {
  try {
    const slot = await TimeTable.create(req.body);
    return res.status(201).json({ success: true, message: 'Timetable slot created', data: slot });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteTimeTableSlot = async (req, res) => {
  try {
    await TimeTable.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: 'Timetable slot deleted' });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

// --- NOTICES ---
const getNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: notices.length, data: notices });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createNotice = async (req, res) => {
  try {
    const notice = await Notice.create(req.body);
    return res.status(201).json({ success: true, message: 'Notice posted successfully', data: notice });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteNotice = async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: 'Notice removed successfully' });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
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
};
