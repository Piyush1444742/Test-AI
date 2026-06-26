import React, { useEffect, useState } from "react";
import "./App.css";
import { API_BASE } from "./api";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const res = await fetch(`${API_BASE}/students`);
      const data = await res.json();

      if (Array.isArray(data)) {
        setStudents(data);
      } else if (data.students) {
        setStudents(data.students);
      } else {
        setStudents([]);
      }
    } catch (err) {
      console.error(err);
      setStudents([]);
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const url = editingId
      ? `${API_BASE}/students/${editingId}`
      : `${API_BASE}/students`;

    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
        }),
      });

      if (!res.ok) {
        alert("Failed to save student");
        return;
      }

      setForm({
        name: "",
        age: "",
        email: "",
        course: "",
      });

      setEditingId(null);
      fetchStudents();
    } catch (err) {
      console.error(err);
    }
  }

  function handleEdit(student) {
    setEditingId(student._id);

    setForm({
      name: student.name,
      age: student.age,
      email: student.email,
      course: student.course,
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this student?")) return;

    await fetch(`${API_BASE}/students/${id}`, {
      method: "DELETE",
    });

    fetchStudents();
  }

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <div className="header">
        <h1>🎓 Student Management System</h1>
        <p>Total Students : {students.length}</p>
      </div>

      <div className="main">

        <div className="card">

          <h2>{editingId ? "Edit Student" : "Add Student"}</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              placeholder="Age"
              name="age"
              value={form.age}
              onChange={handleChange}
            />

            <input
              type="email"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="text"
              placeholder="Course"
              name="course"
              value={form.course}
              onChange={handleChange}
            />

            <button className="primaryBtn">
              {editingId ? "Update Student" : "Add Student"}
            </button>

          </form>

        </div>

        <div className="card">

          <div className="tableHeader">

            <h2>Students</h2>

            <input
              className="search"
              placeholder="Search Student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty">
                    No Students Found
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student._id}>

                    <td>{student.name}</td>

                    <td>{student.age}</td>

                    <td>{student.email}</td>

                    <td>{student.course}</td>

                    <td>

                      <button
                        className="editBtn"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="deleteBtn"
                        onClick={() => handleDelete(student._id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default App;