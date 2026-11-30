# Assignment 1: Student Management System API & Campus Dashboard

A complete, production-ready full-stack web application and RESTful API built with **Node.js**, **Express**, and **MongoDB Atlas** featuring **JWT Authentication**, **Role-Based Access Control (RBAC)**, and an interactive **AttendX Campus Dashboard**.

---

## 🌐 Live Deployment

- **Live Web App & API:** [https://student-management-system-mo33.onrender.com](https://student-management-system-mo33.onrender.com)
- **GitHub Repository:** [https://github.com/nitinkr21nv/student-management-system](https://github.com/nitinkr21nv/student-management-system)
- **Demo Accounts (or use the Demo Student / Demo Admin buttons on the Sign In screen):**
  - **Admin:** `admin@university.edu` / `Password@123` (Full CRUD access)
  - **Student:** `student@university.edu` / `Password@123` (Read-only access; `403 Forbidden` on write operations)

> *Note: Hosted on Render's free tier - if the service has been idle, the first request may take ~30–50 seconds to wake up.*

---

## 🎯 Assignment Objective & Checklist

| # | Requirement | Implementation Status | File Location |
|---|---|:---:|---|
| **1-5** | **User Authentication** | | |
| 1 | Register and Log in using email & password | ✅ Done | `controllers/authController.js` |
| 2 | Hash passwords using bcrypt | ✅ Done | `models/User.js` (pre-save hook) |
| 3 | Generate JWT after successful login | ✅ Done | `controllers/authController.js` |
| 4 | Authentication middleware (`protect`) to guard routes | ✅ Done | `middleware/authMiddleware.js` |
| **6-10**| **Student Management** | | |
| 6 | Add student with `name, email, age, marks, city, department` | ✅ Done | `controllers/studentController.js` |
| 7 | Retrieve all students & individual student details | ✅ Done | `controllers/studentController.js` |
| 8 | Update student information | ✅ Done | `controllers/studentController.js` |
| 9 | Delete student record | ✅ Done | `controllers/studentController.js` |
| **11-15**| **Search, Filtering & Sorting** | | |
| 10 | Find students by city or department | ✅ Done | `GET /api/students?city=Delhi&department=CS` |
| 11 | Retrieve students whose marks are greater than specified value | ✅ Done | `GET /api/students?minMarks=75` |
| 12 | Find students within a given age range | ✅ Done | `GET /api/students?minAge=20&maxAge=23` |
| 13 | Sort students by marks in ascending or descending order | ✅ Done | `GET /api/students?sortBy=marks&order=desc` |
| **16-18**| **Role-Based Authorization** | | |
| 14 | **Admin**: Can create, update, and delete student records | ✅ Done | `middleware/authMiddleware.js` (`authorize('admin')`) |
| 15 | **Student**: Can view records but CANNOT modify them (403 Forbidden) | ✅ Done | `routes/studentRoutes.js` |

---

## 📂 Project Structure

```
Assignment1/
│
├── config/
│   └── db.js                 # MongoDB connection logic (Mongoose)
├── models/
│   ├── User.js               # User schema (email, password, role: admin/student, bcrypt)
│   └── Student.js            # Student schema (name, email, age, marks, city, department)
├── middleware/
│   └── authMiddleware.js     # verifyToken (`protect`) and role-based check (`authorize`)
├── controllers/
│   ├── authController.js     # Register & Login controllers
│   └── studentController.js  # Full CRUD + Advanced Search/Filter/Sort
├── routes/
│   ├── authRoutes.js         # /api/auth routes
│   └── studentRoutes.js      # /api/students routes (protected by JWT & RBAC)
├── public/                   # Interactive Web Dashboard
│   ├── index.html
│   ├── style.css
│   └── app.js
├── .env                      # Environment config (PORT, MONGO_URI, JWT_SECRET)
├── server.js                 # Express application entry point
├── test-api.js               # 21-point automated verification test suite
├── postman_collection.json   # Ready-to-import Postman collection
└── README.md                 # Complete documentation
```

---

## 🚀 How to Run the Project

### 1. Prerequisites
Make sure **MongoDB** is running on your machine:
- Default MongoDB URI: `mongodb://127.0.0.1:27017/student_management_db`
- You can connect via **MongoDB Compass** using:
  ```
  mongodb://127.0.0.1:27017
  ```

### 2. Install Dependencies & Seed Sample Data
```bash
npm install

# Optional: manually seed sample Students, Teachers, Classes, Subjects, TimeTable & Notices
npm run seed
```
*(Note: When running against an empty MongoDB database, `npm start` also automatically seeds initial sample records on startup.)*

### 3. Start the Server
```bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```
The server will start at: **`http://localhost:5000`**

### 4. Open Interactive Dashboard (Bonus)
Open your browser and navigate to:
```
http://localhost:5000
```
- Click **"Quick Admin Login"** to test admin capabilities (creating, editing, deleting students).
- Click **"Quick Student Login"** to verify that read access is allowed, but modifying records returns `403 Forbidden`.
- Use the filter controls to test City, Department, Marks threshold, Age range, and Sorting by marks!

---

## 🧪 Automated Testing

We have included a full test runner that verifies all 21 test conditions across every requirement:

```bash
npm run test-api
```

Expected output:
```
====================================================
 Starting Automated API Tests for Assignment 1
====================================================

✅ PASS | API Server Online & Root Accessible 
✅ PASS | Register Admin User (Role: admin) 
✅ PASS | Register Student User (Role: student) 
✅ PASS | Login Admin & Generate JWT Token 
✅ PASS | Login Student & Generate JWT Token 
✅ PASS | Unauthenticated access blocked (401) 
✅ PASS | Authorization: Student blocked from creating record (403 Forbidden) 
✅ PASS | Admin creates 6 student records 
✅ PASS | Authorization: Student CAN view records (200 OK) 
✅ PASS | Filter by City (city=Delhi)
✅ PASS | Filter by Department (department=Computer Science)
✅ PASS | Filter by Marks (marks >= 75)
✅ PASS | Filter by Age Range (minAge=20&maxAge=22)
✅ PASS | Sort by Marks Descending (order=desc)
✅ PASS | Sort by Marks Ascending (order=asc)
✅ PASS | Retrieve student details by ID
✅ PASS | Authorization: Student blocked from updating record (403 Forbidden) 
✅ PASS | Admin updates student record 
✅ PASS | Authorization: Student blocked from deleting record (403 Forbidden) 
✅ PASS | Admin deletes student record 
✅ PASS | Verify deleted student returns 404 Not Found 

====================================================
 All 21 Tests Completed Successfully!
====================================================
```

---

## 🧭 How to View Data in MongoDB Compass

1. Open **MongoDB Compass**.
2. In the "New Connection" screen, enter:
   ```
   mongodb://127.0.0.1:27017
   ```
3. Click **Connect**.
4. In the left sidebar, find the database named:
   **`student_management_db`**
5. You will see two collections:
   - **`users`**: Contains registered accounts with hashed passwords (`bcrypt`) and roles (`admin` or `student`).
   - **`students`**: Contains all student records with fields `name`, `email`, `age`, `marks`, `city`, `department`, `createdAt`, `updatedAt`.

---

## 📡 API Endpoints Reference

### 1. Authentication Endpoints

#### Register User
- **Method:** `POST`
- **URL:** `/api/auth/register`
- **Body:**
```json
{
  "name": "Admin Officer",
  "email": "admin@university.edu",
  "password": "Password@123",
  "role": "admin"
}
```

#### Login User
- **Method:** `POST`
- **URL:** `/api/auth/login`
- **Body:**
```json
{
  "email": "admin@university.edu",
  "password": "Password@123"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "_id": "674...",
    "name": "Admin Officer",
    "email": "admin@university.edu",
    "role": "admin",
    "token": "eyJhbGciOiJIUzI1..."
  }
}
```

---

### 2. Student Endpoints (Protected by JWT)

> **Note:** Include header `Authorization: Bearer <your_jwt_token>` with every request below.

#### Create Student (Admin Only)
- **Method:** `POST`
- **URL:** `/api/students`
- **Body:**
```json
{
  "name": "Aaron Sharma",
  "email": "aaron@university.edu",
  "age": 21,
  "marks": 92,
  "city": "Delhi",
  "department": "Computer Science"
}
```

#### Get All Students (With Search, Filters, Sorting)
- **Method:** `GET`
- **URL:** `/api/students`
- **Query Parameters Supported:**
  - `city`: e.g. `/api/students?city=Delhi`
  - `department`: e.g. `/api/students?department=Computer Science`
  - `minMarks`: e.g. `/api/students?minMarks=75`
  - `minAge` & `maxAge`: e.g. `/api/students?minAge=20&maxAge=23`
  - `sortBy` & `order`: e.g. `/api/students?sortBy=marks&order=desc` (or `asc`)
  - Combinations: `/api/students?department=Computer Science&minMarks=80&sortBy=marks&order=desc`

#### Get Single Student
- **Method:** `GET`
- **URL:** `/api/students/:id`

#### Update Student (Admin Only)
- **Method:** `PUT`
- **URL:** `/api/students/:id`
- **Body:**
```json
{
  "marks": 96,
  "city": "New Delhi"
}
```

#### Delete Student (Admin Only)
- **Method:** `DELETE`
- **URL:** `/api/students/:id`
