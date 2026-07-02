const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Swarna@123",
    database: "futureme_db"
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed!");
        console.log(err);
        return;
    }

    console.log("Database Connected Successfully!");
});

// Home Route
app.get("/", (req, res) => {
    res.send("FutureMe AI Backend Running Successfully");
});

// Analyze Route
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
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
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
app.listen(5000, () => {
    console.log("==================================");
    console.log("FutureMe AI Server Started");
    console.log("http://localhost:5000");
    console.log("==================================");
});