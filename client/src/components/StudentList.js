import React from "react";

function StudentList({ students, onDelete, onEdit }) {
  return (
    <>
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <table className="student-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Class</th>
      <th>Age</th>
      <th>Actions</th>
    </tr>
  </thead>

  <tbody>
    {students.map((s) => (
      <tr key={s.id}>
        <td>{s.name}</td>
        <td>{s.class}</td>
        <td>{s.age}</td>
        <td>
          <button onClick={() => onEdit(s)}>Edit</button>
          <button className="dlt"
            style={{ marginLeft: "8px" }}
            onClick={() => onDelete(s.id)}
          >
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      )}
    </>
  );
}

export default StudentList;
