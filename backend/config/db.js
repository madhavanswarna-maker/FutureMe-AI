const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Swarna@123",   // Replace with your MySQL password
    database: "futureme_db"
});

db.connect((err) => {

    if (err) {
        console.log("❌ Database Connection Failed");
        console.log(err);
        return;
    }

    console.log("✅ Database Connected Successfully!");

});

module.exports = db;