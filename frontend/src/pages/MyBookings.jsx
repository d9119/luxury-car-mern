import { useEffect, useState } from "react";
import API from "../services/api";
import "./BookingsCommon.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    try {
      const res = await API.get("/bookings/my");
      setBookings(res.data);
    } catch (err) {
      alert("Failed to load your bookings");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="page-container">
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="nav-left">Cars</div>
        <div className="nav-actions">
          <span className="nav-link">My Bookings</span>
          <span className="nav-link" onClick={logout}>Logout</span>
        </div>
      </div>

      <h2>My Bookings</h2>

      {bookings.length === 0 && <p>No bookings found</p>}

      {bookings.map((booking) => (
        <div key={booking._id} className="booking-card">
          {/* IMAGE */}
          {booking.carId?.image ? (
            <img
              src={`https://luxury-car-mern.onrender.com${booking.carId.image}`}
              alt="car"
              className="booking-img"
            />
          ) : (
            <div className="no-image">Car Removed</div>
          )}

          {/* INFO */}
          <div className="booking-info">
            <h3>
              {booking.carId
                ? `${booking.carId.brand} ${booking.carId.model}`
                : "Car Deleted"}
            </h3>

            <p>
              <strong>Dates:</strong>{" "}
              {new Date(booking.startDate).toDateString()} →{" "}
              {new Date(booking.endDate).toDateString()}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span className={`status ${booking.status.toLowerCase()}`}>
                {booking.status}
              </span>
            </p>

            <p>
              <strong>Total:</strong> ₹{booking.totalAmount}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MyBookings;
