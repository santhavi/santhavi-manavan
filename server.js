const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/collegeEventDB")
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));

// Schema (No unique email now)
const studentSchema = new mongoose.Schema({
    name: String,
    registerNumber: String,
    email: String,
    branch: String,
    department: String,
    event: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Student = mongoose.model("Student", studentSchema);

// Register API
app.post("/register", async (req, res) => {
    try {

        const newStudent = new Student(req.body);
        await newStudent.save();

        res.json({
            message: "Registration Successful!",
            status: "success"
        });

    } catch (error) {
        res.json({
            message: "Registration Failed",
            status: "error"
        });
    }
});

app.listen(3000, () => {
    console.log("Server Running on http://localhost:3000");
});