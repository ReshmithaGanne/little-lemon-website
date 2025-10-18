import React, { useState } from "react";

function BookingForm({ onAddBooking }) {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!formData.name) err.name = "Name is required";
    if (!formData.date) err.date = "Date is required";
    if (!formData.time) err.time = "Time is required";
    if (!formData.guests || formData.guests <= 0)
      err.guests = "Enter a valid number of guests";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAddBooking(formData);
      setFormData({ name: "", date: "", time: "", guests: "" });
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking Form">
      <label htmlFor="name">Full Name:</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.name}
      />
      {errors.name && <span className="error">{errors.name}</span>}

      <label htmlFor="date">Date:</label>
      <input
        type="date"
        id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.date}
      />
      {errors.date && <span className="error">{errors.date}</span>}

      <label htmlFor="time">Time:</label>
      <input
        type="time"
        id="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        aria-required="true"
        aria-invalid={!!errors.time}
      />
      {errors.time && <span className="error">{errors.time}</span>}

      <label htmlFor="guests">Number of Guests:</label>
      <input
        type="number"
        id="guests"
        name="guests"
        value={formData.guests}
        onChange={handleChange}
        min="1"
        aria-required="true"
        aria-invalid={!!errors.guests}
      />
      {errors.guests && <span className="error">{errors.guests}</span>}

      <button type="submit">Submit Booking</button>
    </form>
  );
}

export default BookingForm;
