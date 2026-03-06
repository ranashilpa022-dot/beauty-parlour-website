const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service" },
  date: String,
  time: String,
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model("Booking", bookingSchema);
