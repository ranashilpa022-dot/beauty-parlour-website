const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  name: String,
  email: String,
  serviceName: String,
  price: Number,
  date: String,
  time: String,

  status: {
    type: String,
    default: "Confirmed"
  }

});

module.exports = mongoose.model("Booking", bookingSchema);