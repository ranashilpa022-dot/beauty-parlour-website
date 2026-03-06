const router = require("express").Router();
const Booking = require("../models/Booking");
const nodemailer = require("nodemailer");

// Email transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ranashilpa022@gmail.com",
    pass: "Shilpa@07"
  }
});

// Create booking
router.post("/", async (req, res) => {

  try {

    const booking = new Booking({
      name: req.body.name,
      email: req.body.email,
      serviceName: req.body.serviceName,
      price: req.body.price,
      date: req.body.date,
      time: req.body.time
    });

    await booking.save();

    // Email message
    const mailOptions = {
      from: "ranashilpa022@gmail.com",
      to: "ranashilpa022@gmail.com",
      subject: "New Parlour Booking",
      text: `
New Booking Received 💅

Customer Name: ${req.body.name}
Customer Email: ${req.body.email}
Service: ${req.body.serviceName}
Price: ₹${req.body.price}
Date: ${req.body.date}
Time: ${req.body.time}
`
    };

    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: "Booking Confirmed & Email Sent"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Booking Failed"
    });

  }

});

// Get all bookings
router.get("/", async (req, res) => {

  try {

    const bookings = await Booking.find();
    res.json(bookings);

  } catch (error) {

    res.status(500).json("Error fetching bookings");

  }

});

module.exports = router;