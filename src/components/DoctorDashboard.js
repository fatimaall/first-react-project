import React from "react";
import "../App.css";

function DoctorDashboard() {
  const approve = () => alert("The appointment is approved.");
  const decline = () => alert("The appointment is declined.");
  return (
    <>
      <header>
        <h1>Welcome, Doctor Smith</h1>
        <nav>
          <ul>
            <li>
              <a href="index.html">Home</a>
            </li>
            <li>
              <a href="#appointments">View Appointments</a>
            </li>
            <li>
              <a href="#manage">Manage Appointments</a>
            </li>
            <li>
              <a href="logout.html">Logout</a>
            </li>
          </ul>
        </nav>
      </header>

      <section id="doctor-profile">
        <h2>Dr. Smith</h2>
        <figure>
          <img
            src="doctorFigure.jpg"
            alt="Dr.Smith"
            id="doctor-img"
            width="300"
            height="200"
          />
          <figcaption>Dr. Smith - Cardiologist</figcaption>
        </figure>
      </section>

      <section id="appointments">
        <h2>Upcoming Approved Appointments</h2>
        <table>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>2025-02-25</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="manage">
        <h2>Manage Appointments</h2>
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Marie Doe</td>
              <td>Dr.Smith</td>
              <td>2025-04-15</td>
              <td>Pending</td>
              <td>
                <button onClick={approve}>Approve</button>
                <button onClick={decline}>Decline</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  );
}
export default DoctorDashboard;
