const Booking = require("../models/Booking");
const Car = require("../models/Car");

/* ================= CREATE BOOKING (USER) ================= */
exports.createBooking = async (req, res) => {
  try {
    const { carId, startDate, endDate } = req.body;

    // ✅ userId comes from JWT
    const userId = req.user._id;

    if (!carId || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) {
      return res
        .status(400)
        .json({ message: "End date must be after start date" });
    }

    // Calculate days (inclusive)
    const days =
      Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    const totalAmount = days * car.rentPerDay;

    const booking = await Booking.create({
      userId,
      carId,
      startDate: start,
      endDate: end,
      totalAmount,
      status: "Booked"
    });

    res.status(201).json(booking);

  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({ message: "Failed to create booking" });
  }
};

/* ================= GET MY BOOKINGS (USER) ================= */
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate("carId");

    res.json(bookings);
  } catch (error) {
    console.error("Fetch my bookings error:", error);
    res.status(500).json({ message: "Failed to fetch my bookings" });
  }
};

/* ================= GET ALL BOOKINGS (ADMIN) ================= */
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("carId")
      .populate("userId", "name email");

    res.json(bookings);
  } catch (error) {
    console.error("Fetch bookings error:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

/* ================= UPDATE BOOKING STATUS (ADMIN) ================= */
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // ✅ Just update status (Booked / Confirmed / Completed / Refused)
    booking.status = status;
    await booking.save();

    res.json({
      message: "Booking status updated",
      booking
    });

  } catch (error) {
    console.error("Update booking error:", error);
    res.status(500).json({ message: "Failed to update booking status" });
  }
};
