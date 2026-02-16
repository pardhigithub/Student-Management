const express = require("express");
const cors = require("cors");

const app = express();

const sequelize = require("./database");
const Student = require("./models/Student");

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from SQLite");
});

app.get("/students", async (req, res) => {
  try {
    const students = await Student.findAll();

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching students",
      error: error.message,
    });
  }
});

app.delete("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedStudent = await Student.destroy({
      where: { id },
    });

    if (!deletedStudent) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting student",
      error: error.message,
    });
  }
});

app.put("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, class: studentClass, age } = req.body;

    const student = await Student.findByPk(id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    student.name = name ?? student.name;
    student.email = email ?? student.email;
    student.class = studentClass ?? student.class;
    student.age = age ?? student.age;

    await student.save();

    res.status(200).json({
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating student",
      error: error.message,
    });
  }
});



app.post("/students", async (req, res) => {
  try {
    const { name, email, class: studentClass, age } = req.body;

    const student = await Student.create({
      name,
      email,
      class: studentClass,
      age,
    });

    res.status(201).json({
      message: "Student added successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding student",
      error: error.message,
    });
  }
});

sequelize.sync()
  .then(() => {
    console.log("Database synced - Student table is ready");
  })
  .catch((err) => {
    console.log("Sync error:", err);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server started on port http://localhost:5000");
});

