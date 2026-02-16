import React from "react";

function StudentForm({
  name,
  email,
  studentClass,
  age,
  setName,
  setEmail,
  setStudentClass,
  setAge,
  handleSubmit,
  editingId,
  cancelEdit,
}) {
  return (
    <>
      <h2>{editingId ? "Update Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />

        <input
          placeholder="Class"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">
          {editingId ? "Update Student" : "Add Student"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        )}
      </form>
    </>
  );
}

export default StudentForm;
