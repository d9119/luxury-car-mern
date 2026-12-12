import { useEffect, useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "./Cars.css";

function Cars() {
  const [cars, setCars] = useState([]);
  const [role, setRole] = useState(""); // user | admin
  const navigate = useNavigate();

  useEffect(() => {
    loadCars();
    detectRole();
  }, []);

  /* ================= FETCH CARS ================= */
  const loadCars = async () => {
    try {
      const res = await API.get("/cars");
      setCars(res.data);
    } catch (err) {
      console.error("Failed to load cars");
    }
  };

  /* ================= DETECT ROLE ================= */
  const detectRole = () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const decoded = JSON.parse(atob(token.split(".")[1]));
      setRole(decoded.role);
    } catch (err) {
      console.error("Invalid token");
    }
  };

  /* ================= BOOK HANDLER ================= */
  const handleBook = (carId) => {
    if (role === "admin") {
      alert("Admin is not allowed to book cars");
      return;
    }
    navigate(`/book/${carId}`);
  };

  /* ================= DELETE CAR (ADMIN) ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;

    try {
      await API.delete(`/cars/${id}`);
      setCars((prev) => prev.filter((car) => car._id !== id));
      alert("Car deleted successfully");
    } catch (err) {
      alert("Failed to delete car");
    }
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="cars-page">

      {/* ========== TOP BAR ========== */}
      <div className="top-bar">
        <div className="nav-left">Cars</div>

        <div className="nav-actions">
          {/* USER */}
          {role === "user" && (
            <Link to="/my-bookings" className="add-car-link">
              My Bookings
            </Link>
          )}

          {/* ADMIN */}
          {role === "admin" && (
            <>
              <Link to="/admin/add-car" className="add-car-link">
                Add Car
              </Link>

              <Link to="/admin/bookings" className="add-car-link">
                View Bookings
              </Link>
            </>
          )}

          <div className="nav-right" onClick={handleLogout}>
            Logout
          </div>
        </div>
      </div>

      {/* ========== TITLE ========== */}
      <h2>Available Cars</h2>

      {cars.length === 0 && <p>No cars available</p>}

      {/* ========== CARS GRID ========== */}
      <div className="cars-grid">
        {cars.map((car) => (
          <div key={car._id} className="car-card">

            {/* IMAGE */}
            {car.image && (
              <img
                src={`https://luxury-car-mern.onrender.com${car.image}`}
                alt={`${car.brand} ${car.model}`}
              />
            )}

            {/* INFO */}
            <div className="car-info">
              <h3>{car.brand} {car.model}</h3>

              <p className="rent">
                Rent / day: <span>₹{car.rentPerDay}</span>
              </p>

              <p className="price">
                Price: ₹{car.price}
              </p>

              {/* BUTTONS */}
              <div className="car-buttons">
                <button
                  className="book-btn"
                  onClick={() => handleBook(car._id)}
                >
                  Book Now
                </button>

                {role === "admin" && (
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(car._id)}
                  >
                    Delete
                  </button>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Cars;
