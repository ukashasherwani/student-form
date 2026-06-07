const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();

// Middleware (Data read karne aur frontend ko connect karne ke liye)
app.use(cors());
app.use(express.json());

// 1. Database Connection (Yeh command automatically aapke folder mein 'student.db' file bana degi)
const db = new sqlite3.Database('./student.db', (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('Connected to SQLite (SQL) Database successfully!');
    }
});

// 2. Students Table Banayein (Structured SQL Queries)
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            rollNo TEXT,
            age INTEGER,
            course TEXT
        )
    `, (err) => {
        if (err) console.error(err.message);
        else console.log("Students Table is Ready!");
    });
});

// Simple Test Route (Check karne ke liye ke server chal raha hai)
app.get('/', (req, res) => {
    res.send("SQL Backend Server is Running with SQLite!");
});




//CRUD Operations
// 1. CREATE: Naya student add karne ke liye
app.post('/api/students', (req, res) => {
    const { name, rollNo, age, course } = req.body;
    const sql = `INSERT INTO students (name, rollNo, age, course) VALUES (?, ?, ?, ?)`;
    
    // params mein hum variables pass karte hain taake SQL injection na ho (basic security)
    const params = [name, rollNo, age, course];

    db.run(sql, params, function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        // 'this.lastID' se humein naye insert hone wale student ki ID milti hai
        res.json({
            success: true,
            message: "Student added successfully!",
            data: { id: this.lastID, name, rollNo, age, course }
        });
    });
});

// 2. READ: Saare students ki list dekhne ke liye
app.get('/api/students', (req, res) => {
    const sql = "SELECT * FROM students";
    
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        // 'rows' mein database ka saara data array ki shakal mein hota hai
        res.json({
            success: true,
            message: "Success",
            data: rows
        });
    });
});

// 3. UPDATE: Kisi student ka data edit karne ke liye
app.put('/api/students/:id', (req, res) => {
    const { name, rollNo, age, course } = req.body;
    const { id } = req.params;
    const sql = `UPDATE students SET name = ?, rollNo = ?, age = ?, course = ? WHERE id = ?`;
    const params = [name, rollNo, age, course, id];

    db.run(sql, params, function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({
            success: true,
            message: "Student updated successfully!",
            changes: this.changes // Yeh batata hai kitni rows update huin
        });
    });
});

// 4. DELETE: Kisi student ko remove karne ke liye
app.delete('/api/students/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM students WHERE id = ?';

    db.run(sql, id, function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({
            success: true,
            message: "Student deleted successfully!",
            changes: this.changes
        });
    });
});




// Server ko Port 5000 par start karna
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});