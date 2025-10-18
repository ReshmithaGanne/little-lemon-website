import React, { useState } from "react";
import BookingForm from "./BookingForm";

function BookingPage() {
  const [bookings, setBookings] = useState([]);

  const addBooking = (newBooking) => {
    setBookings([...bookings, newBooking]);
    alert("✅ Booking submitted successfully!");
  };

  return (
    <section id="bookings">
      <h2>Reserve a Table</h2>
      <BookingForm onAddBooking={addBooking} />
      <div className="bookings-list">
        {bookings.length > 0 && (
          <ul>
            {bookings.map((b, index) => (
              <li key={index}>
                {b.name} – {b.date} at {b.time} for {b.guests} guests
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default BookingPage;
