import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = "http://localhost:5000/api/students";

function App() {
  // 1. States
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: '', rollNo: '', age: '', course: '' });
  const [editId, setEditId] = useState(null);

  // 2. READ: Data load karna
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(API_URL);
    setStudents(res.data.data);
  };

  // 3. Form Inputs Handle Karna
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 4. CREATE & UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`${API_URL}/${editId}`, formData);
      setEditId(null);
    } else {
      await axios.post(API_URL, formData);
    }
    setFormData({ name: '', rollNo: '', age: '', course: '' });
    fetchStudents();
  };

  // 5. DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    }
  };

  // 6. EDIT
  const handleEdit = (student) => {
    setEditId(student.id);
    setFormData({
      name: student.name,
      rollNo: student.rollNo,
      age: student.age,
      course: student.course
    });
  };

  return (
    <div className="container my-5" style={{ maxWidth: '850px' }}>
      {/* Main Header */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-white">Student Registration System</h2>
      </div>

      {/* Form Section inside a Nice Card */}
      <div className="card shadow-sm mb-5">
        <div className={`card-header text-white ${editId ? 'bg-primary' : 'bg-success'}`}>
          <h5 className="card-title mb-0 fw-bold">{editId ? "Edit Student Details" : "Add New Student"}</h5>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Full Name</label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Roll Number</label>
                <input type="text" name="rollNo" className="form-control" value={formData.rollNo} onChange={handleChange} placeholder="CS-101" required />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Age</label>
                <input type="number" name="age" className="form-control" value={formData.age} onChange={handleChange} placeholder="20" required />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Course</label>
                <input type="text" name="course" className="form-control" value={formData.course} onChange={handleChange} placeholder="Web Development" required />
              </div>
              <div className="col-12 text-end mt-4">
                <button type="submit" className={`btn px-4 py-2 ${editId ? 'btn-primary' : 'btn-success'}`}>
                  {editId ? "Update Student" : "Register Student"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Table Section */}
      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-bold">Registered Students List</h5>
          <span className="badge bg-light text-dark">{students.length} Total</span>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover table-striped mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th className="ps-4">Name</th>
                  <th>Roll No</th>
                  <th>Age</th>
                  <th>Course</th>
                  <th className="text-center pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-4">No students registered yet.</td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td className="ps-4 fw-semibold">{student.name}</td>
                      <td><span className="badge bg-secondary">{student.rollNo}</span></td>
                      <td>{student.age} Yrs</td>
                      <td>{student.course}</td>
                      <td className="text-center pe-4">
                        <button onClick={() => handleEdit(student)} className="btn btn-sm btn-outline-primary me-2">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(student.id)} className="btn btn-sm btn-outline-danger">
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
    </div>
  );
}

export default App;