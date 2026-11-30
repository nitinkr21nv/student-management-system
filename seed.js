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

const seedStudents = [
  { name: 'Aaron Sharma', email: 'aaron.sharma@university.edu', roll: '101', phone: '+91 9797976495', dob: '2005-05-15', age: 21, marks: 92, city: 'Delhi', department: 'Computer Science' },
  { name: 'Ajeet Patel', email: 'ajeet.patel@university.edu', roll: '102', phone: '+91 9112345679', dob: '2005-08-20', age: 21, marks: 78, city: 'Mumbai', department: 'Information Technology' },
  { name: 'Alok Verma', email: 'alok.verma@university.edu', roll: '103', phone: '+91 7091175711', dob: '2006-02-12', age: 20, marks: 88, city: 'Delhi', department: 'Computer Science' },
  { name: 'Aman Gupta', email: 'aman.gupta@university.edu', roll: '104', phone: '+91 9760906811', dob: '2004-11-30', age: 22, marks: 65, city: 'Bangalore', department: 'Electronics' },
  { name: 'Anjali Singh', email: 'anjali.singh@university.edu', roll: '105', phone: '+91 9234567904', dob: '2005-09-05', age: 21, marks: 96, city: 'Mumbai', department: 'Computer Science' },
  { name: 'Ayush Patania', email: 'ayush.patania@university.edu', roll: '106', phone: '+91 9380165326', dob: '2003-04-14', age: 23, marks: 58, city: 'Chandigarh', department: 'Mechanical' },
  { name: 'Bhavna Nair', email: 'bhavna.nair@university.edu', roll: '107', phone: '+91 9845011223', dob: '2006-01-19', age: 20, marks: 91, city: 'Bangalore', department: 'AI & Data Science' },
  { name: 'Chirag Mehta', email: 'chirag.mehta@university.edu', roll: '108', phone: '+91 9820144556', dob: '2005-03-27', age: 21, marks: 84, city: 'Ahmedabad', department: 'Information Technology' },
  { name: 'Deepika Joshi', email: 'deepika.joshi@university.edu', roll: '109', phone: '+91 9711223399', dob: '2006-07-08', age: 20, marks: 95, city: 'Delhi', department: 'AI & Data Science' },
  { name: 'Devansh Kulkarni', email: 'devansh.k@university.edu', roll: '110', phone: '+91 9823456712', dob: '2004-12-03', age: 22, marks: 76, city: 'Pune', department: 'Computer Science' },
  { name: 'Esha Chatterjee', email: 'esha.c@university.edu', roll: '111', phone: '+91 9830098765', dob: '2005-10-11', age: 21, marks: 89, city: 'Kolkata', department: 'Electronics' },
  { name: 'Farhan Siddiqui', email: 'farhan.s@university.edu', roll: '112', phone: '+91 9897654321', dob: '2004-06-22', age: 22, marks: 73, city: 'Lucknow', department: 'Civil Engineering' },
  { name: 'Gaurav Bansal', email: 'gaurav.bansal@university.edu', roll: '113', phone: '+91 9810456789', dob: '2007-01-25', age: 19, marks: 82, city: 'Jaipur', department: 'Computer Science' },
  { name: 'Harshita Agarwal', email: 'harshita.a@university.edu', roll: '114', phone: '+91 9926012345', dob: '2005-04-09', age: 21, marks: 94, city: 'Indore', department: 'AI & Data Science' },
  { name: 'Ishaan Malhotra', email: 'ishaan.m@university.edu', roll: '115', phone: '+91 9818765432', dob: '2006-08-14', age: 20, marks: 69, city: 'Delhi', department: 'Mechanical' },
  { name: 'Jhanvi Deshmukh', email: 'jhanvi.d@university.edu', roll: '116', phone: '+91 9822908765', dob: '2005-11-18', age: 21, marks: 87, city: 'Pune', department: 'Information Technology' },
  { name: 'Kabir Khanna', email: 'kabir.khanna@university.edu', roll: '117', phone: '+91 9815034567', dob: '2003-09-29', age: 23, marks: 62, city: 'Chandigarh', department: 'Civil Engineering' },
  { name: 'Lavanya Reddy', email: 'lavanya.r@university.edu', roll: '118', phone: '+91 9848056781', dob: '2006-05-04', age: 20, marks: 93, city: 'Hyderabad', department: 'Computer Science' },
  { name: 'Manav Tiwari', email: 'manav.tiwari@university.edu', roll: '119', phone: '+91 9839011224', dob: '2004-02-17', age: 22, marks: 71, city: 'Lucknow', department: 'Electronics' },
  { name: 'Nandini Iyer', email: 'nandini.iyer@university.edu', roll: '120', phone: '+91 9840122334', dob: '2005-06-21', age: 21, marks: 97, city: 'Chennai', department: 'AI & Data Science' },
  { name: 'Omkar Jadhav', email: 'omkar.jadhav@university.edu', roll: '121', phone: '+91 9820778899', dob: '2004-08-08', age: 22, marks: 64, city: 'Mumbai', department: 'Mechanical' },
  { name: 'PrachiSaxena', email: 'prachi.saxena@university.edu', roll: '122', phone: '+91 9829044332', dob: '2006-03-16', age: 20, marks: 85, city: 'Jaipur', department: 'Information Technology' },
  { name: 'Raghavendra Rao', email: 'raghav.rao@university.edu', roll: '123', phone: '+91 9849123456', dob: '2005-01-30', age: 21, marks: 79, city: 'Hyderabad', department: 'Electronics' },
  { name: 'Sanya Kapoor', email: 'sanya.kapoor@university.edu', roll: '124', phone: '+91 9811987654', dob: '2007-04-02', age: 19, marks: 90, city: 'Delhi', department: 'Computer Science' },
  { name: 'Tanmay Bose', email: 'tanmay.bose@university.edu', roll: '125', phone: '+91 9831234560', dob: '2004-10-24', age: 22, marks: 74, city: 'Kolkata', department: 'Civil Engineering' },
  { name: 'Utkarsh Mishra', email: 'utkarsh.m@university.edu', roll: '126', phone: '+91 9826543219', dob: '2003-12-11', age: 23, marks: 55, city: 'Indore', department: 'Mechanical' },
  { name: 'Vaishnavi Hegde', email: 'vaishnavi.h@university.edu', roll: '127', phone: '+91 9845678901', dob: '2006-09-09', age: 20, marks: 86, city: 'Bangalore', department: 'Information Technology' },
  { name: 'Yashvardhan Singh', email: 'yash.singh@university.edu', roll: '128', phone: '+91 9825098123', dob: '2005-07-13', age: 21, marks: 81, city: 'Ahmedabad', department: 'Computer Science' },
  { name: 'Zoya Qureshi', email: 'zoya.qureshi@university.edu', roll: '129', phone: '+91 9820554433', dob: '2006-11-28', age: 20, marks: 91, city: 'Mumbai', department: 'AI & Data Science' },
  { name: 'Siddharth Menon', email: 'siddharth.m@university.edu', roll: '130', phone: '+91 9841067890', dob: '2004-04-19', age: 22, marks: 77, city: 'Chennai', department: 'Electronics' },
];

// Fix minor spacing on student 122 name cleanly
seedStudents[21].name = 'Prachi Saxena';

const seedTeachers = [
  { name: 'Dr. Rajesh Sharma', email: 'rajesh.sharma@university.edu', phone: '+91 9811223344', department: 'Computer Science', subject: 'Full Stack Web Development', qualification: 'Ph.D. in Computer Science', designation: 'Professor & HOD' },
  { name: 'Prof. Sunita Rao', email: 'sunita.rao@university.edu', phone: '+91 9822334455', department: 'Computer Science', subject: 'Database Management Systems', qualification: 'M.Tech (IIT Delhi)', designation: 'Associate Professor' },
  { name: 'Dr. Vikram Malhotra', email: 'vikram.m@university.edu', phone: '+91 9833445566', department: 'Information Technology', subject: 'Data Structures & Algorithms', qualification: 'Ph.D. in Software Eng.', designation: 'Assistant Professor' },
  { name: 'Prof. Neha Gupta', email: 'neha.gupta@university.edu', phone: '+91 9844556677', department: 'Electronics', subject: 'Embedded Systems & IoT', qualification: 'M.Tech (VLSI)', designation: 'Assistant Professor' },
  { name: 'Dr. Amit Verma', email: 'amit.verma@university.edu', phone: '+91 9855667788', department: 'Mechanical', subject: 'Thermodynamics & Robotics', qualification: 'Ph.D. in Mechanical Eng.', designation: 'Professor' },
  { name: 'Dr. Kavita Krishnan', email: 'kavita.k@university.edu', phone: '+91 9840112233', department: 'AI & Data Science', subject: 'Machine Learning & Neural Networks', qualification: 'Ph.D. (IISc Bangalore)', designation: 'Professor & AI Lead' },
  { name: 'Prof. Arjun Deshpande', email: 'arjun.d@university.edu', phone: '+91 9823112244', department: 'AI & Data Science', subject: 'Applied Statistics & Python', qualification: 'M.Tech in Data Science', designation: 'Associate Professor' },
  { name: 'Dr. Meenakshi Sundaram', email: 'meenakshi.s@university.edu', phone: '+91 9841223355', department: 'Information Technology', subject: 'Cloud Computing & DevOps', qualification: 'Ph.D. in Distributed Systems', designation: 'Associate Professor' },
  { name: 'Prof. Rohan Kulkarni', email: 'rohan.k@university.edu', phone: '+91 9822445566', department: 'Electronics', subject: 'Digital Signal Processing', qualification: 'M.Tech (NIT Surathkal)', designation: 'Assistant Professor' },
  { name: 'Dr. Suresh Nair', email: 'suresh.nair@university.edu', phone: '+91 9847001122', department: 'Civil Engineering', subject: 'Structural Analysis & CAD', qualification: 'Ph.D. in Structural Eng.', designation: 'Professor & HOD' },
  { name: 'Prof. Ananya Chatterjee', email: 'ananya.c@university.edu', phone: '+91 9830556677', department: 'Computer Science', subject: 'Computer Networks & Security', qualification: 'M.Tech (IIT Kharagpur)', designation: 'Assistant Professor' },
  { name: 'Prof. Vivek Joshi', email: 'vivek.joshi@university.edu', phone: '+91 9829334455', department: 'Mechanical', subject: 'Fluid Mechanics & Mechatronics', qualification: 'M.Tech (BITS Pilani)', designation: 'Senior Lecturer' },
];

const seedClasses = [
  { name: 'CSE - 3rd Semester', section: 'A', room: 'Lab 101', capacity: 60, teacher: 'Dr. Rajesh Sharma' },
  { name: 'CSE - 3rd Semester', section: 'B', room: 'Lab 102', capacity: 60, teacher: 'Prof. Sunita Rao' },
  { name: 'AI & DS - 3rd Semester', section: 'A', room: 'AI Innovation Lab 201', capacity: 55, teacher: 'Dr. Kavita Krishnan' },
  { name: 'AI & DS - 3rd Semester', section: 'B', room: 'AI Lab 202', capacity: 55, teacher: 'Prof. Arjun Deshpande' },
  { name: 'IT - 3rd Semester', section: 'A', room: 'Room 204', capacity: 55, teacher: 'Dr. Vikram Malhotra' },
  { name: 'IT - 3rd Semester', section: 'B', room: 'Cloud Lab 205', capacity: 50, teacher: 'Dr. Meenakshi Sundaram' },
  { name: 'ECE - 3rd Semester', section: 'A', room: 'Room 305', capacity: 50, teacher: 'Prof. Neha Gupta' },
  { name: 'ECE - 3rd Semester', section: 'B', room: 'DSP Lab 306', capacity: 50, teacher: 'Prof. Rohan Kulkarni' },
  { name: 'ME - 3rd Semester', section: 'A', room: 'Workshop 1', capacity: 45, teacher: 'Dr. Amit Verma' },
  { name: 'CE - 3rd Semester', section: 'A', room: 'Design Studio 401', capacity: 45, teacher: 'Dr. Suresh Nair' },
];

const seedSubjects = [
  { code: 'CS301', name: 'Full Stack Web Development', department: 'Computer Science', credits: 4 },
  { code: 'CS302', name: 'Database Management Systems (DBMS)', department: 'Computer Science', credits: 4 },
  { code: 'CS303', name: 'Data Structures & Algorithms', department: 'Computer Science', credits: 4 },
  { code: 'CS304', name: 'Computer Networks & Cybersecurity', department: 'Computer Science', credits: 3 },
  { code: 'IT301', name: 'Operating Systems & Linux', department: 'Information Technology', credits: 3 },
  { code: 'IT302', name: 'Cloud Computing & DevOps', department: 'Information Technology', credits: 4 },
  { code: 'AI301', name: 'Machine Learning & Neural Networks', department: 'AI & Data Science', credits: 4 },
  { code: 'AI302', name: 'Applied Statistics & Data Analytics', department: 'AI & Data Science', credits: 4 },
  { code: 'EC301', name: 'Microprocessors & Microcontrollers', department: 'Electronics', credits: 4 },
  { code: 'EC302', name: 'Digital Signal Processing & IoT', department: 'Electronics', credits: 3 },
  { code: 'ME301', name: 'Thermodynamics & Industrial Robotics', department: 'Mechanical', credits: 4 },
  { code: 'CE301', name: 'Structural Analysis & Smart Cities CAD', department: 'Civil Engineering', credits: 4 },
];

const seedTimetable = [
  { day: 'Monday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Full Stack Web Dev', teacher: 'Dr. Rajesh Sharma', room: 'Lab 101' },
  { day: 'Monday', period: 2, time: '10:00 AM - 11:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Database Systems (DBMS)', teacher: 'Prof. Sunita Rao', room: 'Lab 102' },
  { day: 'Monday', period: 3, time: '11:15 AM - 12:15 PM', className: 'CSE - 3rd Semester (A)', subject: 'Data Structures & Algorithms', teacher: 'Dr. Vikram Malhotra', room: 'Room 204' },
  { day: 'Monday', period: 4, time: '01:30 PM - 02:30 PM', className: 'AI & DS - 3rd Semester (A)', subject: 'Machine Learning', teacher: 'Dr. Kavita Krishnan', room: 'AI Lab 201' },

  { day: 'Tuesday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Operating Systems', teacher: 'Prof. Neha Gupta', room: 'Room 305' },
  { day: 'Tuesday', period: 2, time: '10:00 AM - 11:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Full Stack Lab Project', teacher: 'Dr. Rajesh Sharma', room: 'Lab 101' },
  { day: 'Tuesday', period: 3, time: '11:15 AM - 12:15 PM', className: 'IT - 3rd Semester (A)', subject: 'Cloud Computing & DevOps', teacher: 'Dr. Meenakshi Sundaram', room: 'Cloud Lab 205' },
  { day: 'Tuesday', period: 4, time: '01:30 PM - 02:30 PM', className: 'CSE - 3rd Semester (B)', subject: 'Computer Networks', teacher: 'Prof. Ananya Chatterjee', room: 'Lab 102' },

  { day: 'Wednesday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'DBMS Practical', teacher: 'Prof. Sunita Rao', room: 'Lab 102' },
  { day: 'Wednesday', period: 2, time: '10:00 AM - 11:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Data Structures Lab', teacher: 'Dr. Vikram Malhotra', room: 'Lab 201' },
  { day: 'Wednesday', period: 3, time: '11:15 AM - 12:15 PM', className: 'ECE - 3rd Semester (A)', subject: 'Digital Signal Processing', teacher: 'Prof. Rohan Kulkarni', room: 'DSP Lab 306' },
  { day: 'Wednesday', period: 4, time: '01:30 PM - 02:30 PM', className: 'AI & DS - 3rd Semester (A)', subject: 'Applied Statistics', teacher: 'Prof. Arjun Deshpande', room: 'AI Lab 202' },

  { day: 'Thursday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Full Stack Web Dev', teacher: 'Dr. Rajesh Sharma', room: 'Lab 101' },
  { day: 'Thursday', period: 2, time: '10:00 AM - 11:00 AM', className: 'ME - 3rd Semester (A)', subject: 'Thermodynamics & Robotics', teacher: 'Dr. Amit Verma', room: 'Workshop 1' },
  { day: 'Thursday', period: 3, time: '11:15 AM - 12:15 PM', className: 'CE - 3rd Semester (A)', subject: 'Structural Analysis & CAD', teacher: 'Dr. Suresh Nair', room: 'Design Studio 401' },
  { day: 'Thursday', period: 4, time: '01:30 PM - 02:30 PM', className: 'IT - 3rd Semester (A)', subject: 'Linux System Admin', teacher: 'Dr. Vikram Malhotra', room: 'Room 204' },

  { day: 'Friday', period: 1, time: '09:00 AM - 10:00 AM', className: 'CSE - 3rd Semester (A)', subject: 'Project Review & Mentoring', teacher: 'All Faculty', room: 'Seminar Hall' },
  { day: 'Friday', period: 2, time: '10:00 AM - 11:00 AM', className: 'AI & DS - 3rd Semester (A)', subject: 'Neural Networks Lab', teacher: 'Dr. Kavita Krishnan', room: 'AI Innovation Lab 201' },
  { day: 'Friday', period: 3, time: '11:15 AM - 12:15 PM', className: 'ECE - 3rd Semester (A)', subject: 'Embedded Systems & IoT', teacher: 'Prof. Neha Gupta', room: 'Room 305' },
  { day: 'Friday', period: 4, time: '01:30 PM - 02:30 PM', className: 'ME - 3rd Semester (A)', subject: 'Fluid Mechanics Lab', teacher: 'Prof. Vivek Joshi', room: 'Workshop 1' },

  { day: 'Saturday', period: 1, time: '09:30 AM - 10:30 AM', className: 'All Departments (3rd Sem)', subject: 'Competitive Coding & DSA Bootcamp', teacher: 'Dr. Vikram Malhotra', room: 'Auditorium A' },
  { day: 'Saturday', period: 2, time: '10:45 AM - 11:45 AM', className: 'All Departments (3rd Sem)', subject: 'Industry Tech Talk: Cloud & AI', teacher: 'Dr. Meenakshi Sundaram', room: 'Seminar Hall' },
  { day: 'Saturday', period: 3, time: '12:00 PM - 01:00 PM', className: 'CSE / IT / AI & DS', subject: 'Capstone Hackathon Sprint', teacher: 'Dr. Rajesh Sharma', room: 'Innovation Center' },
  { day: 'Saturday', period: 4, time: '02:00 PM - 03:00 PM', className: 'All Departments', subject: 'Mentor-Mentee Progress Review', teacher: 'Department Mentors', room: 'Respective Labs' },
];

const seedNotices = [
  { title: 'Full Stack Assignment 1 Submission Deadline', category: 'Academic', content: 'All 3rd semester students are requested to complete and submit their Full Stack API & Dashboard Assignment by Friday 5:00 PM.', postedBy: 'HOD Computer Science' },
  { title: 'Mid-Term Examinations Schedule Announced', category: 'Exam', content: 'The Mid-Term practical and theory examinations will commence from next Monday. Please check the department notice board for seating arrangement.', postedBy: 'Controller of Examination' },
  { title: 'Annual Technical Symposium & Hackathon 2026', category: 'Event', content: 'Registrations are now open for the 48-Hour Hackathon! Win cash prizes and internship opportunities. Teams of 3-4 can apply.', postedBy: 'Dean Student Affairs' },
  { title: 'Campus Placement & Internship Pre-Talk', category: 'Event', content: 'Leading product engineering teams will host a campus internship orientation session in the Main Auditorium this Thursday at 3:00 PM.', postedBy: 'Training & Placement Cell' },
  { title: 'Central Library Extended Hours During Exams', category: 'General', content: 'The Central Digital Library and Reading Hall will remain open until 11:00 PM on weekdays and 8:00 PM on weekends throughout exam month.', postedBy: 'Chief Librarian' },
  { title: 'AI & Cloud Computing Workshop Certificates Ready', category: 'Academic', content: 'Students who attended the 3-day Cloud & AI Bootcamp can collect their verified digital badges from the Department Office.', postedBy: 'AI & DS Coordinator' },
  { title: 'End-Semester Practical Viva Rubrics Published', category: 'Exam', content: 'Lab assessment rubrics for CS301, CS302, IT301, and AI301 have been uploaded. Ensure project GitHub links are submitted before viva.', postedBy: 'Examination Cell' },
  { title: 'Merit-cum-Means Scholarship Renewal Window', category: 'General', content: 'Eligible students with CGPA >= 8.0 or 80%+ marks can submit their scholarship renewal forms on the Academic Office desk by the 15th.', postedBy: 'Registrar Office' },
];

const seedData = async () => {
  // 1. Ensure Default Demo Accounts (Admin & Student) without breaking existing sessions
  const defaultUsers = [
    { name: 'Admin Officer', email: 'admin@university.edu', password: 'Password@123', role: 'admin' },
    { name: 'Student Viewer', email: 'student@university.edu', password: 'Password@123', role: 'student' },
  ];

  for (const u of defaultUsers) {
    const exists = await User.findOne({ email: u.email });
    if (!exists) {
      await User.create(u);
    }
  }
  console.log('[Seed] Default Admin & Student accounts ensured.');

  // 2. Seed Students (idempotent by email -> ensures 30 realistic students)
  const existingStudentEmails = new Set((await Student.find({}, 'email')).map(s => s.email.toLowerCase()));
  const missingStudents = seedStudents.filter(s => !existingStudentEmails.has(s.email.toLowerCase()));
  if (missingStudents.length > 0) {
    await Student.insertMany(missingStudents);
    console.log(`[Seed] Added ${missingStudents.length} students.`);
  }

  // 3. Seed Teachers (idempotent by email -> ensures 12 faculty members)
  const existingTeacherEmails = new Set((await Teacher.find({}, 'email')).map(t => t.email.toLowerCase()));
  const missingTeachers = seedTeachers.filter(t => !existingTeacherEmails.has(t.email.toLowerCase()));
  if (missingTeachers.length > 0) {
    await Teacher.insertMany(missingTeachers);
    console.log(`[Seed] Added ${missingTeachers.length} teachers.`);
  }

  // 4. Seed Classes (idempotent by name + section -> ensures 10 classes)
  const existingClasses = new Set((await ClassModel.find({}, 'name section')).map(c => `${c.name}::${c.section}`));
  const missingClasses = seedClasses.filter(c => !existingClasses.has(`${c.name}::${c.section}`));
  if (missingClasses.length > 0) {
    await ClassModel.insertMany(missingClasses);
    console.log(`[Seed] Added ${missingClasses.length} classes.`);
  }

  // 5. Seed Subjects (idempotent by code -> ensures 12 subjects)
  const existingSubjectCodes = new Set((await Subject.find({}, 'code')).map(s => s.code.toUpperCase()));
  const missingSubjects = seedSubjects.filter(s => !existingSubjectCodes.has(s.code.toUpperCase()));
  if (missingSubjects.length > 0) {
    await Subject.insertMany(missingSubjects);
    console.log(`[Seed] Added ${missingSubjects.length} subjects.`);
  }

  // 6. Seed TimeTable (idempotent by day + period + className -> ensures 24 slots Mon-Sat)
  const existingSlots = new Set((await TimeTable.find({}, 'day period className')).map(t => `${t.day}::${t.period}::${t.className}`));
  const missingSlots = seedTimetable.filter(t => !existingSlots.has(`${t.day}::${t.period}::${t.className}`));
  if (missingSlots.length > 0) {
    await TimeTable.insertMany(missingSlots);
    console.log(`[Seed] Added ${missingSlots.length} timetable slots.`);
  }

  // 7. Seed Notices (idempotent by title -> ensures 8 notices)
  const existingNoticeTitles = new Set((await Notice.find({}, 'title')).map(n => n.title));
  const missingNotices = seedNotices.filter(n => !existingNoticeTitles.has(n.title));
  if (missingNotices.length > 0) {
    await Notice.insertMany(missingNotices);
    console.log(`[Seed] Added ${missingNotices.length} notices.`);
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
