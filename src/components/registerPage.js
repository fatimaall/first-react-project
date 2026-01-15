import "../App.css";
import React, { useState } from "react";
import { Link } from "react-router-dom";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const [extraFields, setExtraFields] = useState(null);

  const validateRegisterForm = (e) => {
    e.preventDefault();
    if (!name || !email || !password || !role) {
      alert("Please fill in all required fields.");
      return;
    }
    localStorage.setItem("userRole", role);
    alert(`Registration Successful!\nWelcome ${name}\nRole: ${role}`);
  };

  const updateRoleFields = (e) => {
    const selectedRole = e.target.value;
    setRole(selectedRole);

    if (selectedRole === "doctor") {
      setExtraFields(
        <>
          <label htmlFor="doctor-specialization">Specialization:</label>
          <input
            type="text"
            id="doctor-specialization"
            name="specialization"
            placeholder="Enter your specialization"
          />

          <label htmlFor="doctor-license">Medical License Number:</label>
          <input
            type="text"
            id="doctor-license"
            name="licenseNumber"
            placeholder="Enter your license number"
          />
        </>
      );
    } else if (selectedRole === "patient") {
      setExtraFields(
        <>
          <label htmlFor="patient-insurance">Insurance Provider:</label>
          <input
            type="text"
            id="patient-insurance"
            name="insuranceProvider"
            placeholder="Enter insurance provider"
          />

          <label htmlFor="patient-dob">Date of Birth:</label>
          <input type="date" id="patient-dob" name="dateOfBirth" />
        </>
      );
    } else {
      setExtraFields(null);
    }
  };

  return (
    <div>
      <header>
        <h1>Register</h1>
      </header>

      <div id="register-form" style={{ width: "400px", margin: "0 auto" }}>
        <form onSubmit={validateRegisterForm}>
          <label htmlFor="full-name">Full Name:</label>
          <input
            type="text"
            id="full-name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          <label htmlFor="role">Register As:</label>
          <select
            id="role"
            name="role"
            value={role}
            onChange={updateRoleFields}
            required
          >
            <option value="">Select your role</option>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          {extraFields}

          <button type="submit">Register</button>
        </form>

        <p className="center-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
