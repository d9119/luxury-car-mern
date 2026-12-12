import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Cars from "./pages/Cars";
import BookCar from "./pages/BookCar";
import MyBookings from "./pages/MyBookings"; // ✅ NEW
import AdminAddCar from "./pages/AdminAddCar";
import AdminBookings from "./pages/AdminBookings";

function App() {
  return (
    <Router>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER */}
        <Route path="/cars" element={<Cars />} />
        <Route path="/book/:id" element={<BookCar />} />
        <Route path="/my-bookings" element={<MyBookings />} /> {/* ✅ NEW */}

        {/* ADMIN */}
        <Route path="/admin/add-car" element={<AdminAddCar />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />

      </Routes>
    </Router>
  );
}

export default App;
