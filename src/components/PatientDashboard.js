import React, { useState } from "react";
import "../App.css";

function PatientDashboard() {
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    id: "",
    doctor: "",
    date: "",
  });

  const patientName = "John";

  const handleBookSubmit = (event) => {
    event.preventDefault();
    if (doctor && date) {
      alert(
        `Appointment booked with ${doctor.replace("_", " ")} on ${date}!`
      );
      return;
    }
    alert("Please select a doctor and date.");
  };

  const handleOpenUpdate = (id, selectedDoctor, selectedDate) => {
    setUpdateForm({
      id,
      doctor: selectedDoctor,
      date: selectedDate,
    });
    setShowModal(true);
  };

  const handleCloseUpdate = () => {
    setShowModal(false);
  };

  const handleUpdateChange = (event) => {
    const { name, value } = event.target;
    setUpdateForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = (event) => {
    event.preventDefault();
    if (!updateForm.doctor || !updateForm.date) {
      alert("Please choose a doctor and date before updating.");
      return;
    }

    alert(
      `Appointment updated with ${updateForm.doctor.replace("_", " ")} on ${
        updateForm.date
      }.`
    );
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this appointment?")) {
      alert(`Appointment ${id} deleted.`);
    }
  };

  return (
    <>
      <header>
        <h1>Welcome, Patient {patientName}</h1>
        <nav>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="#book">Book Appointment</a>
            </li>
            <li>
              <a href="#manage">Manage Appointments</a>
            </li>
            <li>
              <a href="/logout">Logout</a>
            </li>
          </ul>
        </nav>
      </header>

      <section id="book">
        <h2>Book an Appointment</h2>

        <form onSubmit={handleBookSubmit}>
          <label htmlFor="doctor">Choose a Doctor:</label>
          <select
            id="doctor"
            name="doctor"
            value={doctor}
            onChange={(event) => setDoctor(event.target.value)}
            required
          >
            <option value="" disabled>
              Select a doctor
            </option>
            <option value="dr_smith">Dr. Smith</option>
            <option value="dr_jones">Dr. Jones</option>
          </select>

          <label htmlFor="date">Select Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />

          <button type="submit">Book</button>
        </form>
      </section>

      <section id="manage">
        <h2>Your Appointments</h2>
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dr. Smith</td>
              <td>2025-02-25</td>
              <td>Confirmed</td>
              <td>
                <button
                  type="button"
                  onClick={() =>
                    handleOpenUpdate("1", "dr_smith", "2025-02-25")
                  }
                >
                  Update
                </button>
                <button type="button" onClick={() => handleDelete("1")}>
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {showModal && (
        <div id="update-modal">
          <h2>Update Appointment</h2>

          <form onSubmit={handleUpdateSubmit}>
            <label htmlFor="appointment-id">Appointment ID</label>
            <input
              type="text"
              id="appointment-id"
              name="id"
              value={updateForm.id}
              readOnly
            />

            <label htmlFor="doctor-update">Choose a new doctor:</label>
            <select
              id="doctor-update"
              name="doctor"
              value={updateForm.doctor}
              onChange={handleUpdateChange}
              required
            >
              <option value="dr_smith">Dr. Smith</option>
              <option value="dr_jones">Dr. Jones</option>
            </select>

            <label htmlFor="date-update">Select New Date:</label>
            <input
              type="date"
              id="date-update"
              name="date"
              value={updateForm.date}
              onChange={handleUpdateChange}
              required
            />
            <button type="submit">Update Appointment</button>
            <button type="button" onClick={handleCloseUpdate}>
              Close
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default PatientDashboard;
