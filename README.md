# Student Management REST API

## Project Description
A RESTful API built using Node.js and Express.js to manage student records through CRUD operations.

## Features
- GET – Retrieve all students.
- GET by ID – Retrieve a specific student.
- POST – Add a new student.
- PUT – Update an existing student.
- DELETE – Remove a student.
- JSON request and response handling.
- Proper HTTP status codes for missing records.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| POST | /api/students | Add student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## HTTP Status Codes
- 200 – OK
- 201 – Created
- 400 – Bad Request
- 404 – Not Found

## How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   npm install

4. Start the server:

   node server.js

5. Open http://localhost:3000/api/students

## Testing
Tested all CRUD operations using Postman, including missing student ID scenarios returning 404 Not Found.

## Data Storage
Student records are stored in an in-memory JavaScript array. Data resets when the server restarts.

## Developer
Rayapudi Kasi