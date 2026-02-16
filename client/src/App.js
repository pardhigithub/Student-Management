import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [age, setAge] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchStudents = () => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/students/${editingId}`
      : "http://localhost:5000/students";

    const method = editingId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        class: studentClass,
        age,
      }),
    }).then(() => {
      fetchStudents();
      cancelEdit();
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
    setEmail("");
    setStudentClass("");
    setAge("");
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/students/${id}`, {
      method: "DELETE",
    }).then(() => fetchStudents());
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setName(student.name);
    setEmail(student.email);
    setStudentClass(student.class);
    setAge(student.age);
  };

  return (
    <div className="app-container">
      <h1>Student Management System</h1>

      <StudentForm
        name={name}
        email={email}
        studentClass={studentClass}
        age={age}
        setName={setName}
        setEmail={setEmail}
        setStudentClass={setStudentClass}
        setAge={setAge}
        handleSubmit={handleSubmit}
        editingId={editingId}
        cancelEdit={cancelEdit}
      />

      <hr />

      <StudentList
        students={students}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default App;
