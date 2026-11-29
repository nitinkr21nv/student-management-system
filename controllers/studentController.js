const Student = require('../models/Student');

// @desc    Create a new student
// @route   POST /api/students
// @access  Private (Admin only)
const createStudent = async (req, res) => {
  try {
    const { name, email, age, marks, city, department, roll, phone, dob } = req.body || {};

    // Check required fields
    if (!name || !email || age === undefined || marks === undefined || !city || !department) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, age, marks, city, department.',
      });
    }

    // Check for duplicate student email
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: `Student with email '${email}' already exists.`,
      });
    }

    const student = await Student.create({
      name,
      email,
      age: Number(age),
      marks: Number(marks),
      city,
      department,
      roll: roll || '',
      phone: phone || '',
      dob: dob || '',
    });

    return res.status(201).json({
      success: true,
      message: 'Student record created successfully.',
      data: student,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while creating student.',
    });
  }
};

// @desc    Get all students with search, filtering, and sorting
// @route   GET /api/students
// @access  Private (Admin & Student)
const getStudents = async (req, res) => {
  try {
    const {
      city,
      department,
      minMarks,
      marks,
      minAge,
      maxAge,
      age,
      sortBy,
      order,
      search,
    } = req.query;

    const queryFilter = {};

    // 1. Filter by City (case-insensitive substring/exact match)
    if (city) {
      queryFilter.city = { $regex: new RegExp(`^${city.trim()}$`, 'i') };
    }

    // 2. Filter by Department (case-insensitive match)
    if (department) {
      queryFilter.department = { $regex: new RegExp(`^${department.trim()}$`, 'i') };
    }

    // 3. Filter by Marks: greater than a specified value
    // Supports either minMarks parameter or marks parameter
    const thresholdMarks = minMarks !== undefined ? minMarks : marks;
    if (thresholdMarks !== undefined && thresholdMarks !== '') {
      queryFilter.marks = { $gte: Number(thresholdMarks) };
    }

    // 4. Filter by Age range: minAge and maxAge (or exact age)
    if (minAge !== undefined || maxAge !== undefined) {
      queryFilter.age = {};
      if (minAge !== undefined && minAge !== '') {
        queryFilter.age.$gte = Number(minAge);
      }
      if (maxAge !== undefined && maxAge !== '') {
        queryFilter.age.$lte = Number(maxAge);
      }
    } else if (age !== undefined && age !== '') {
      queryFilter.age = Number(age);
    }

    // Optional: Search by name or email
    if (search) {
      queryFilter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // 5. Sorting: by marks in ascending or descending order
    let sortOptions = {};
    if (sortBy === 'marks') {
      const sortDirection = order && order.toLowerCase() === 'asc' ? 1 : -1;
      sortOptions.marks = sortDirection;
    } else if (order === 'asc' || order === 'desc') {
      // Default to sorting by marks if only order is provided
      sortOptions.marks = order === 'asc' ? 1 : -1;
    } else {
      // Default sort by latest creation
      sortOptions.createdAt = -1;
    }

    const students = await Student.find(queryFilter).sort(sortOptions);

    return res.status(200).json({
      success: true,
      count: students.length,
      appliedFilters: {
        city: city || null,
        department: department || null,
        minMarks: thresholdMarks || null,
        minAge: minAge || null,
        maxAge: maxAge || null,
        sortBy: sortBy || (order ? 'marks' : 'createdAt'),
        order: order || (sortBy === 'marks' ? 'desc' : 'desc'),
      },
      data: students,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while fetching students.',
    });
  }
};

// @desc    Get single student by ID
// @route   GET /api/students/:id
// @access  Private (Admin & Student)
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID '${req.params.id}' not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Student ID format.',
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while fetching student details.',
    });
  }
};

// @desc    Update student information
// @route   PUT /api/students/:id
// @access  Private (Admin only)
const updateStudent = async (req, res) => {
  try {
    let student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID '${req.params.id}' not found.`,
      });
    }

    // Check if new email is already taken by another student
    if (req.body.email && req.body.email !== student.email) {
      const emailTaken = await Student.findOne({ email: req.body.email });
      if (emailTaken) {
        return res.status(400).json({
          success: false,
          message: `Email '${req.body.email}' is already in use by another student.`,
        });
      }
    }

    student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: 'Student record updated successfully.',
      data: student,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Student ID format.',
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while updating student.',
    });
  }
};

// @desc    Delete a student record
// @route   DELETE /api/students/:id
// @access  Private (Admin only)
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID '${req.params.id}' not found.`,
      });
    }

    await student.deleteOne();

    return res.status(200).json({
      success: true,
      message: `Student '${student.name}' (ID: ${req.params.id}) deleted successfully.`,
      data: {},
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid Student ID format.',
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while deleting student.',
    });
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
