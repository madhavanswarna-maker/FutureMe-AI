const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../config/db");

const router = express.Router();

/* ===========================
   Test Route
=========================== */

router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "User API Working Successfully!"
    });
});


/* ===========================
   Register User
=========================== */

router.post("/register", async (req, res) => {

    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password) {
        return res.json({
            success: false,
            message: "Please fill all fields"
        });
    }

    // Check whether email already exists
    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, result) => {

            if (err) {
                console.log(err);

                return res.json({
                    success: false,
                    message: "Database Error"
                });
            }

            if (result.length > 0) {
                return res.json({
                    success: false,
                    message: "Email already registered"
                });
            }

            try {

                // Encrypt Password
                const hashedPassword = await bcrypt.hash(password, 10);

                db.query(
                    "INSERT INTO users(fullname,email,password) VALUES(?,?,?)",
                    [fullname, email, hashedPassword],
                    (err, result) => {

                        if (err) {
                            console.log(err);

                            return res.json({
                                success: false,
                                message: "Registration Failed"
                            });
                        }

                        res.json({
                            success: true,
                            message: "Registration Successful!"
                        });

                    }
                );

            }
            catch (error) {

                console.log(error);

                res.json({
                    success: false,
                    message: "Server Error"
                });

            }

        }
    );

});


/* ===========================
   Login User
=========================== */

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.json({
            success: false,
            message: "Please enter email and password"
        });
    }

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        async (err, result) => {

            if (err) {

                console.log(err);

                return res.json({
                    success: false,
                    message: "Database Error"
                });

            }

            if (result.length === 0) {

                return res.json({
                    success: false,
                    message: "User not found"
                });

            }

            const user = result[0];

            const match = await bcrypt.compare(password, user.password);

            if (!match) {

                return res.json({
                    success: false,
                    message: "Incorrect Password"
                });

            }

            res.json({
                success: true,
                message: "Login Successful!",
                user: {
                    id: user.id,
                    fullname: user.fullname,
                    email: user.email
                }
            });

        }
    );

});


module.exports = router;