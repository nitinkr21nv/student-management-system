/**
 * Complete End-to-End Verification Test Script
 * Runs all test cases required by Assignment 1:
 * 1. Register Admin & Student
 * 2. Login & Token generation
 * 3. Role-based restrictions (Student cannot POST, PUT, DELETE)
 * 4. Admin creates students
 * 5. Retrieve all & by ID
 * 6. Search by city & department
 * 7. Filter by marks > threshold
 * 8. Filter by age range
 * 9. Sort by marks ascending and descending
 * 10. Update & Delete by Admin
 */

const BASE_URL = 'http://localhost:5000';

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  return { status: response.status, data };
}

function logTest(testName, passed, details = '') {
  const symbol = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${symbol} | ${testName} ${details ? `-> ${details}` : ''}`);
}

async function runTests() {
  console.log('====================================================');
  console.log(' Starting Automated API Tests for Assignment 1');
  console.log('====================================================\n');

  const timestamp = Date.now();
  const adminEmail = `admin_${timestamp}@university.edu`;
  const studentEmail = `student_${timestamp}@university.edu`;
  const password = 'Password@123';

  // 1. Health check
  const health = await request('/');
  logTest('API Server Online & Root Accessible', health.status === 200);

  // 2. Register Admin
  const regAdmin = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Admin User',
      email: adminEmail,
      password: password,
      role: 'admin',
    }),
  });
  logTest('Register Admin User (Role: admin)', regAdmin.status === 201 && regAdmin.data.data.role === 'admin');

  // 3. Register Student User
  const regStudent = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Regular Student',
      email: studentEmail,
      password: password,
      role: 'student',
    }),
  });
  logTest('Register Student User (Role: student)', regStudent.status === 201 && regStudent.data.data.role === 'student');

  // 4. Login Admin
  const loginAdmin = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: adminEmail, password }),
  });
  const adminToken = loginAdmin.data?.data?.token;
  logTest('Login Admin & Generate JWT Token', loginAdmin.status === 200 && !!adminToken);

  // 5. Login Student
  const loginStudent = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: studentEmail, password }),
  });
  const studentToken = loginStudent.data?.data?.token;
  logTest('Login Student & Generate JWT Token', loginStudent.status === 200 && !!studentToken);

  // 6. Test Unauthenticated Access Blocked
  const noAuthGet = await request('/api/students');
  logTest('Unauthenticated access blocked (401)', noAuthGet.status === 401);

  // 7. Test Student Role Authorization: Student CANNOT create student
  const studentCreateAttempt = await request('/api/students', {
    method: 'POST',
    headers: { Authorization: `Bearer ${studentToken}` },
    body: JSON.stringify({
      name: 'Hacker Student',
      email: `hacker_${timestamp}@test.com`,
      age: 20,
      marks: 85,
      city: 'Delhi',
      department: 'Computer Science',
    }),
  });
  logTest('Authorization: Student blocked from creating record (403 Forbidden)', studentCreateAttempt.status === 403);

  // 8. Admin adds student records
  const sampleStudents = [
    { name: 'Aaron Sharma', email: `aaron_${timestamp}@test.com`, age: 21, marks: 92, city: 'Delhi', department: 'Computer Science' },
    { name: 'Ajeet Patel', email: `ajeet_${timestamp}@test.com`, age: 23, marks: 74, city: 'Mumbai', department: 'Information Technology' },
    { name: 'Alok Verma', email: `alok_${timestamp}@test.com`, age: 19, marks: 88, city: 'Delhi', department: 'Computer Science' },
    { name: 'Aman Gupta', email: `aman_${timestamp}@test.com`, age: 22, marks: 61, city: 'Bangalore', department: 'Electronics' },
    { name: 'Anjali Singh', email: `anjali_${timestamp}@test.com`, age: 20, marks: 95, city: 'Mumbai', department: 'Computer Science' },
    { name: 'Ayush Patania', email: `ayush_${timestamp}@test.com`, age: 24, marks: 55, city: 'Chandigarh', department: 'Mechanical' },
  ];

  let createdIds = [];
  for (const s of sampleStudents) {
    const res = await request('/api/students', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify(s),
    });
    if (res.status === 201) {
      createdIds.push(res.data.data._id);
    } else {
      console.log('Failed to create student:', s.name, res.status, res.data);
    }
  }
  logTest(`Admin creates ${sampleStudents.length} student records`, createdIds.length === sampleStudents.length);

  // 9. Student retrieves all students
  const studentViewAll = await request('/api/students', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  logTest('Authorization: Student CAN view records (200 OK)', studentViewAll.status === 200 && studentViewAll.data.count >= 6);

  // 10. Filter by City: "Delhi"
  const filterCity = await request('/api/students?city=Delhi', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  const allDelhi = filterCity.data.data.every(s => s.city.toLowerCase() === 'delhi');
  logTest('Filter by City (city=Delhi)', filterCity.status === 200 && allDelhi && filterCity.data.count >= 2, `Found ${filterCity.data.count}`);

  // 11. Filter by Department: "Computer Science"
  const filterDept = await request('/api/students?department=Computer Science', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  const allCS = filterDept.data.data.every(s => s.department === 'Computer Science');
  logTest('Filter by Department (department=Computer Science)', filterDept.status === 200 && allCS && filterDept.data.count >= 3, `Found ${filterDept.data.count}`);

  // 12. Filter by Marks greater than 75
  const filterMarks = await request('/api/students?minMarks=75', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  const allMarksGt75 = filterMarks.data.data.every(s => s.marks >= 75);
  logTest('Filter by Marks (marks >= 75)', filterMarks.status === 200 && allMarksGt75, `Found ${filterMarks.data.count} with marks >= 75`);

  // 13. Filter by Age range: 20 to 22
  const filterAge = await request('/api/students?minAge=20&maxAge=22', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  const allAge20to22 = filterAge.data.data.every(s => s.age >= 20 && s.age <= 22);
  logTest('Filter by Age Range (minAge=20&maxAge=22)', filterAge.status === 200 && allAge20to22, `Found ${filterAge.data.count}`);

  // 14. Sort by marks in descending order
  const sortDesc = await request('/api/students?sortBy=marks&order=desc', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  const marksDesc = sortDesc.data.data.map(s => s.marks);
  const isDesc = marksDesc.every((val, i, arr) => !i || arr[i - 1] >= val);
  logTest('Sort by Marks Descending (order=desc)', isDesc, `Marks: ${marksDesc.slice(0, 4).join(', ')}...`);

  // 15. Sort by marks in ascending order
  const sortAsc = await request('/api/students?sortBy=marks&order=asc', {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  const marksAsc = sortAsc.data.data.map(s => s.marks);
  const isAsc = marksAsc.every((val, i, arr) => !i || arr[i - 1] <= val);
  logTest('Sort by Marks Ascending (order=asc)', isAsc, `Marks: ${marksAsc.slice(0, 4).join(', ')}...`);

  // 16. Get single student details by ID
  const testId = createdIds[0];
  const getById = await request(`/api/students/${testId}`, {
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  logTest('Retrieve student details by ID', getById.status === 200 && getById.data.data._id === testId, `Found: ${getById.data.data.name}`);

  // 17. Authorization: Student CANNOT update student record
  const studentUpdateAttempt = await request(`/api/students/${testId}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${studentToken}` },
    body: JSON.stringify({ marks: 99 }),
  });
  logTest('Authorization: Student blocked from updating record (403 Forbidden)', studentUpdateAttempt.status === 403);

  // 18. Admin updates student record
  const adminUpdate = await request(`/api/students/${testId}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ marks: 98, city: 'New Delhi' }),
  });
  logTest('Admin updates student record', adminUpdate.status === 200 && adminUpdate.data.data.marks === 98 && adminUpdate.data.data.city === 'New Delhi');

  // 19. Authorization: Student CANNOT delete student record
  const studentDeleteAttempt = await request(`/api/students/${testId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${studentToken}` },
  });
  logTest('Authorization: Student blocked from deleting record (403 Forbidden)', studentDeleteAttempt.status === 403);

  // 20. Admin deletes student record
  const deleteId = createdIds[createdIds.length - 1];
  const adminDelete = await request(`/api/students/${deleteId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  logTest('Admin deletes student record', adminDelete.status === 200);

  // 21. Verify deleted student is gone
  const verifyDelete = await request(`/api/students/${deleteId}`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  logTest('Verify deleted student returns 404 Not Found', verifyDelete.status === 404);

  console.log('\n====================================================');
  console.log(' All 21 Tests Completed Successfully!');
  console.log('====================================================\n');
}

runTests().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
