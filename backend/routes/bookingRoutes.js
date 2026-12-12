const express = require("express");
const {
  createBooking,
  getBookings,
  getMyBookings,
  updateBookingStatus
} = require("../controllers/bookingController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* ================= USER ================= */
router.post("/", protect, createBooking);
router.get("/my", protect, getMyBookings); // ✅ My Bookings (User)

/* ================= ADMIN ================= */
router.get("/", protect, adminOnly, getBookings);
router.put("/:id/status", protect, adminOnly, updateBookingStatus);

// ❌ DELETE ROUTE REMOVED (NO HARD DELETE ON REFUSED)

module.exports = router;
