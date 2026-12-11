
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Temporary student database
let students = [
    {
        id: 1,
        name: "Kasi",
        course: "CSE-AIML",
        email: "kasi@example.com"
    },
    {
        id: 2,
        name: "Rahul",
        course: "CSE",
        email: "rahul@example.com"
    }
];

// GET: Retrieve all students
app.get("/api/students", (req, res) => {
    res.status(200).json(students);
});

// GET: Retrieve student by ID
app.get("/api/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

// POST: Add a new student
app.post("/api/students", (req, res) => {
    const { name, course, email } = req.body;

    if (!name || !course || !email) {
        return res.status(400).json({
            message: "Name, course and email are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        course,
        email
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT: Update student
app.put("/api/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, course, email } = req.body;

    if (!name || !course || !email) {
        return res.status(400).json({
            message: "Name, course and email are required"
        });
    }

    student.name = name;
    student.course = course;
    student.email = email;

    res.status(200).json({
        message: "Student updated successfully",
        student
    });
});

// DELETE: Remove student
app.delete("/api/students/:id", (req, res) => {
    const studentIndex = students.findIndex(
        s => s.id === Number(req.params.id)
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
