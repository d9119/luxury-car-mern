import { useEffect, useState } from "react";
import API from "../services/api";
import "./BookingsCommon.css";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings");
      setBookings(res.data);
    } catch (err) {
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}/status`, { status });
      fetchBookings();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="page-container">
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="nav-left">Admin</div>
        <div className="nav-actions">
          <span className="nav-link">View Bookings</span>
          <span className="nav-link" onClick={logout}>Logout</span>
        </div>
      </div>

      <h2>All Bookings (Admin)</h2>

      {bookings.filter(b => b.status !== "Refused").length === 0 && (
        <p>No bookings found</p>
      )}

      {bookings
        .filter(b => b.status !== "Refused")
        .map((booking) => (
          <div key={booking._id} className="booking-card">
            {booking.carId?.image ? (
              <img
                src={`https://luxury-car-mern.onrender.com${booking.carId.image}`}
                alt="car"
                className="booking-img"
              />
            ) : (
              <div className="no-image">Car Removed</div>
            )}

            <div className="booking-info">
              <h3>
                {booking.carId
                  ? `${booking.carId.brand} ${booking.carId.model}`
                  : "Car Deleted"}
              </h3>

              <p>
                <strong>User:</strong>{" "}
                {booking.userId?.name} ({booking.userId?.email})
              </p>

              <p>
                <strong>Dates:</strong>{" "}
                {new Date(booking.startDate).toDateString()} →{" "}
                {new Date(booking.endDate).toDateString()}
              </p>

              <p><strong>Total:</strong> ₹{booking.totalAmount}</p>

              <select
                value={booking.status}
                onChange={(e) =>
                  updateStatus(booking._id, e.target.value)
                }
                disabled={booking.status === "Completed"}
              >
                <option value="Booked">Booked</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Refused">Refused</option>
              </select>
            </div>
          </div>
        ))}
    </div>
  );
}

export default AdminBookings;
