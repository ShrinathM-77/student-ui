import React, { useState } from "react";
import "./StudentForm.css";

export default function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    gender: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Student Registered Successfully!");
    console.log(formData);
  };

  return (
    <div className="wrapper">
      <div className="form-card">
        <h2>Student Registration</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter full name"
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter email"
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              required
              placeholder="Enter age"
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Select Course</label>
            <select name="course" required onChange={handleChange}>
              <option value="">Choose course</option>
              <option value="BCA">BCA</option>
              <option value="BBA">BBA</option>
              <option value="BCS">BCS</option>
              <option value="MBA">MBA</option>
            </select>
          </div>

          <div className="input-group">
            <label>Gender</label>
            <div className="gender-box">
              <label>
                <input type="radio" name="gender" value="Male" onChange={handleChange} />
                Male
              </label>
              <label>
                <input type="radio" name="gender" value="Female" onChange={handleChange} />
                Female
              </label>
            </div>
          </div>

          <button className="submit-btn" type="submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
