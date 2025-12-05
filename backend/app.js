const express = require("express");
const mysql = require("mysql");
const app = express();

// Database connection
const db = mysql.createConnection({
    host: "database",
    user: "root",
    password: "root",
    database: "mydb"
});

db.connect(err => {
    if (err) throw err;
    console.log("DB connected");
});

app.get("/", (req, res) => {
    res.send("Backend API Working!");
});

app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) throw err;
        res.send(result);
    });
});

app.listen(3000, () => {
    console.log("Backend running on port 3000");
});

