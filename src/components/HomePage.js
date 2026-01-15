import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function HomePage() {
  const showSpecialty = (text) => alert(text);
  const [todayText, setTodayText] = useState("");

  useEffect(() => {
    alert("Welcome to Our Clinic Website!");
    setTodayText(`Today's Date: ${new Date().toDateString()}`);
  }, []);

  return (
    <>
      <header>
        <h1>Welcome to Our Clinic</h1>
        <nav>
          <ul type="disc">
            <li>
              <a href="#intro">About Us</a>
            </li>
            <li>
              <a href="#intro-video">View Us</a>
            </li>
            <li>
              <a href="#appointment-info">Meet Our Doctors</a>
            </li>
            <li>
              <a href="#clinic-stats">Our Clinic at a Glance</a>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </ul>
        </nav>
      </header>

      <section id="intro">
        <h2>About Our Clinic</h2>
        <p>
          We offer a range of medical services to ensure your health is in the
          best hands. Whether you're visiting for a routine check-up or
          specialized care, our experienced staff is here to assist you.
        </p>

        <h3>Our Services Include:</h3>
        <ul type="disc">
          <li>General Check-ups</li>
          <li>Pediatric Care</li>
          <li>Cardiology</li>
          <li>Orthopedics</li>
          <li>Dermatology</li>
        </ul>
      </section>

      <section id="intro-video">
        <h3>Watch Our Introduction Video</h3>
        <p>
          Learn more about our clinic and the services we offer through this
          introductory video:
        </p>
        <div align="center">
          <video width="600" height="500" controls>
            <source src="clinic-intro.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      <section id="appointment-info">
        <h2>Book Your Appointment</h2>
        <p>
          Booking an appointment with us is easy! Choose a doctor and a time
          that works best for you.
        </p>

        <h3>Available Doctors:</h3>
        <ol type="1">
          <li onClick={() => showSpecialty("Dr. Smith is a Cardiologist")}>
            Dr. Smith - Cardiologist
          </li>
          <li onClick={() => showSpecialty("Dr. Johnson is a Pediatrician")}>
            Dr. Johnson - Pediatrician
          </li>
          <li onClick={() => showSpecialty("Dr. Lee is an Orthopedic Surgeon")}>
            Dr. Lee - Orthopedic Surgeon
          </li>
          <li onClick={() => showSpecialty("Dr. Brown is a Dermatologist")}>
            Dr. Brown - Dermatologist
          </li>
        </ol>
      </section>

      <section id="clinic-stats">
        <h2>Our Clinic at a Glance</h2>
        <p>Here are some quick facts about our clinic:</p>

        <table>
          <thead>
            <tr>
              <th>Stat</th>
              <th>Number</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Doctors</td>
              <td>10</td>
            </tr>
            <tr>
              <td>Patients Treated</td>
              <td>5000+</td>
            </tr>
            <tr>
              <td>Years of Service</td>
              <td>15</td>
            </tr>
          </tbody>
        </table>
      </section>

      <footer>
        <p>
          &copy; 2025 Clinic Appointment Management System. All rights reserved.
        </p>
        <p>{todayText}</p>
      </footer>
    </>
  );
}

export default HomePage;
