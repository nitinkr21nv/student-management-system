const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Student = require('./models/Student');
const Teacher = require('./models/Teacher');
const ClassModel = require('./models/Class');
const Subject = require('./models/Subject');
const TimeTable = require('./models/TimeTable');
const Notice = require('./models/Notice');

const seedData = async () => {
  // 1. Seed Users (Admin & Student) without breaking existing sessions
  const defaultUsers = [
    {
      name: 'Admin Officer',
      email: 'admin@university.edu',
      password: 'Password@123',
      role: 'admin',
    },
    {
      name: 'Student Viewer',
      email: 'student@university.edu',
      password: 'Password@123',
      role: 'student',
    },
  ];

  for (const u of defaultUsers) {
    const exists = await User.findOne({ email: u.email });
    if (!exists) {
      await User.create(u);
    }
  }
  console.log('[Seed] Default Admin & Student accounts ensured.');

  // 2. Seed Students (matching assignment screenshot names and data)
  const existingCount = await Student.countDocuments();
  if (existingCount === 0) {
    await Student.create([
        {
          name: 'Aaron Sharma',
          email: 'aaron.sharma@university.edu',
          roll: '101',
          phone: '+91 9797976495',
          dob: '2005-05-15',
          age: 21,
          marks: 92,
          city: 'Delhi',
          department: 'Computer Science',
        },
        {
          name: 'Ajeet Patel',
          email: 'ajeet.patel@university.edu',
          roll: '102',
          phone: '+91 9112345679',
          dob: '2005-08-20',
          age: 21,
          marks: 78,
          city: 'Mumbai',
          department: 'Information Technology',
        },
        {
          name: 'Alok Verma',
          email: 'alok.verma@university.edu',
          roll: '103',
          phone: '+91 7091175711',
          dob: '2006-02-12',
          age: 20,
          marks: 88,
          city: 'Delhi',
          department: 'Computer Science',
        },
        {
          name: 'Aman Gupta',
          email: 'aman.gupta@university.edu',
          roll: '104',
          phone: '+91 9760906811',
          dob: '2004-11-30',
          age: 22,
          marks: 65,
          city: 'Bangalore',
          department: 'Electronics',
        },
        {
          name: 'Anjali Singh',
          email: 'anjali.singh@university.edu',
          roll: '105',
          phone: '+91 9234567904',
          dob: '2005-09-05',
          age: 21,
          marks: 96,
          city: 'Mumbai',
          department: 'Computer Science',
        },
        {
          name: 'Ayush Patania',
          email: 'ayush.patania@university.edu',
          roll: '106',
          phone: '+91 9380165326',
          dob: '2003-04-14',
          age: 23,
          marks: 58,
          city: 'Chandigarh',
          department: 'Mechanical',
        },
      ]);
      console.log('[Seed] Students seeded successfully.');
    }

    // 3. Seed Teachers
    const teacherCount = await Teacher.countDocuments();
    if (teacherCount === 0) {
      await Teacher.create([
        {
          name: 'Dr. Rajesh Sharma',
          email: 'rajesh.sharma@university.edu',
          phone: '+91 9811223344',
          department: 'Computer Science',
          subject: 'Full Stack Web Development',
          qualification: 'Ph.D. in Computer Science',
          designation: 'Professor & HOD',
        },
        {
          name: 'Prof. Sunita Rao',
          email: 'sunita.rao@university.edu',
          phone: '+91 9822334455',
          department: 'Computer Science',
          subject: 'Database Management Systems',
          qualification: 'M.Tech (IIT Delhi)',
          designation: 'Associate Professor',
        },
        {
          name: 'Dr. Vikram Malhotra',
          email: 'vikram.m@university.edu',
          phone: '+91 9833445566',
          department: 'Information Technology',
          subject: 'Data Structures & Algorithms',
          qualification: 'Ph.D. in Software Eng.',
          designation: 'Assistant Professor',
        },
        {
          name: 'Prof. Neha Gupta',
          email: 'neha.gupta@university.edu',
          phone: '+91 9844556677',
          department: 'Electronics',
          subject: 'Embedded Systems & IoT',
          qualification: 'M.Tech (VLSI)',
          designation: 'Assistant Professor',
        },
        {
          name: 'Dr. Amit Verma',
          email: 'amit.verma@university.edu',
          phone: '+91 9855667788',
          department: 'Mechanical',
          subject: 'Thermodynamics & Robotics',
          qualification: 'Ph.D. in Mechanical Eng.',
          designation: 'Professor',
        },
      ]);
      console.log('[Seed] Teachers seeded successfully.');
    }

    // 4. Seed Classes
    const classCount = await ClassModel.countDocuments();
    if (classCount === 0) {
      await ClassModel.create([
        { name: 'CSE - 3rd Semester', section: 'A', room: 'Lab 101', capacity: 60, teacher: 'Dr. Rajesh Sharma' },
        { name: 'CSE - 3rd Semester', section: 'B', room: 'Lab 102', capacity: 60, teacher: 'Prof. Sunita Rao' },
        { name: 'IT - 3rd Semester', section: 'A', room: 'Room 204', capacity: 55, teacher: 'Dr. Vikram Malhotra' },
        { name: 'ECE - 3rd Semester', section: 'A', room: 'Room 305', capacity: 50, teacher: 'Prof. Neha Gupta' },
        { name: 'ME - 3rd Semester', section: 'A', room: 'Workshop 1', capacity: 45, teacher: 'Dr. Amit Verma' },
      ]);
      console.log('[Seed] Classes seeded successfully.');
    }

    // 5. Seed Subjects
    const subjectCount = await Subject.countDocuments();
    if (subjectCount === 0) {
      await Subject.create([
        { code: 'CS301', name: 'Full Stack Web Development', department: 'Computer Science', credits: 4 },
        { code: 'CS302', name: 'Database Management Systems (DBMS)', department: 'Computer Science', credits: 4 },
        { code: 'CS303', name: 'Data Structures & Algorithms', department: 'Computer Science', credits: 4 },
        { code: 'IT301', name: 'Operating Systems & Linux', department: 'Information Technology', credits: 3 },
        { code: 'EC301', name: 'Microprocessors & Microcontrollers', department: 'Electronics', credits: 4 },
      ]);
      console.log('[Seed] Subjects seeded successfully.');
    }

    // 6. Seed TimeTable
    const ttCount = await TimeTable.countDocuments();
    if (ttCount === 0) {
      await TimeTable.create([
        { day: 'Monday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Full Stack Web Dev', teacher: 'Dr. Rajesh Sharma', room: 'Lab 101' },
        { day: 'Monday', period: 2, time: '10:00 AM - 11:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Database Systems (DBMS)', teacher: 'Prof. Sunita Rao', room: 'Lab 102' },
        { day: 'Monday', period: 3, time: '11:15 AM - 12:15 PM', className: 'CSE - 3rd Semester (A)', subject: 'Data Structures & Algorithms', teacher: 'Dr. Vikram Malhotra', room: 'Room 204' },
        { day: 'Tuesday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Operating Systems', teacher: 'Prof. Neha Gupta', room: 'Room 305' },
        { day: 'Tuesday', period: 2, time: '10:00 AM - 11:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Full Stack Lab Project', teacher: 'Dr. Rajesh Sharma', room: 'Lab 101' },
        { day: 'Wednesday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'DBMS Practical', teacher: 'Prof. Sunita Rao', room: 'Lab 102' },
        { day: 'Wednesday', period: 2, time: '10:00 AM - 11:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Data Structures Lab', teacher: 'Dr. Vikram Malhotra', room: 'Lab 201' },
        { day: 'Thursday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Full Stack Web Dev', teacher: 'Dr. Rajesh Sharma', room: 'Lab 101' },
        { day: 'Friday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Project Review & Mentoring', teacher: 'All Faculty', room: 'Seminar Hall' },
      ]);
      console.log('[Seed] TimeTable seeded successfully.');
    }

    // 7. Seed Notices
    const noticeCount = await Notice.countDocuments();
    if (noticeCount === 0) {
      await Notice.create([
        {
          title: 'Full Stack Assignment 1 Submission Deadline',
          category: 'Academic',
          content: 'All 3rd semester students are requested to complete and submit their Full Stack API & Dashboard Assignment by Friday 5:00 PM.',
          postedBy: 'HOD Computer Science',
        },
        {
          title: 'Mid-Term Examinations Schedule Announced',
          category: 'Exam',
          content: 'The Mid-Term practical and theory examinations will commence from next Monday. Please check the department notice board for seating arrangement.',
          postedBy: 'Controller of Examination',
        },
        {
          title: 'Annual Technical Symposium & Hackathon 2026',
          category: 'Event',
          content: 'Registrations are now open for the 48-Hour Hackathon! Win cash prizes and internship opportunities. Teams of 3-4 can apply.',
          postedBy: 'Dean Student Affairs',
        },
      ]);
    console.log('[Seed] Notices seeded successfully.');
  }

  console.log('[Seed] Database seeding completed successfully!');
};

if (require.main === module) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(async () => {
      console.log('[Seed] Connected to MongoDB...');
      await seedData();
      process.exit(0);
    })
    .catch((error) => {
      console.error('[Seed Error]', error);
      process.exit(1);
    });
}

module.exports = seedData;
