const express = require("express");
const cors = require("cors");

// Database Connection
const db = require("./config/db");

// Routes
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 FutureMe AI Backend Running Successfully");
});

// Career Analysis Route
app.post("/analyze", (req, res) => {

    const {
        name,
        age,
        college,
        cgpa,
        skills,
        projects,
        internships,
        hours,
        certifications,
        domain,
        career,
        salary,
        placement,
        score
    } = req.body;

    const sql = `
    INSERT INTO students
    (
        name,
        age,
        college,
        cgpa,
        skills,
        projects,
        internships,
        study_hours,
        certifications,
        domain,
        career,
        salary,
        placement,
        score
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            name,
            age,
            college,
            cgpa,
            skills,
            projects,
            internships,
            hours,
            certifications,
            domain,
            career,
            salary,
            placement,
            score
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            res.json({
                success: true,
                message: "Student Details Saved Successfully!"
            });

        }
    );

});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {

    console.log("======================================");
    console.log("🚀 FutureMe AI Server Started");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("======================================");

});