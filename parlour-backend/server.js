const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ========== IN-MEMORY DATABASE (NO MONGODB NEEDED!) ==========
const users = [
  {
    _id: "1",
    name: "Demo User",
    email: "demo@example.com",
    password: bcrypt.hashSync("password123", 10),
  },
];

const bookings = [];

// ========== AUTH ROUTES ==========

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ msg: "Please fill all fields ❌" });
    }

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists ❌" });
    }

    const newUser = {
      _id: String(users.length + 1),
      name,
      email,
      password: bcrypt.hashSync(password, 10),
    };

    users.push(newUser);

    console.log("\n📧 WELCOME EMAIL SENT ✅");
    console.log(`To: ${email}`);
    console.log(`Subject: Welcome to Glow Beauty Parlour ✨`);
    console.log(`Hi ${name}, Thank you for registering! Your account is ready.\n`);

    res.status(201).json({
      msg: "Registration Successful ✅ Check console for email!",
      user: { _id: newUser._id, name: newUser.name, email: newUser.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error ❌" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Please fill all fields ❌" });
    }

    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(401).json({ msg: "Invalid Credentials ❌" });
    }

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) {
      return res.status(401).json({ msg: "Invalid Credentials ❌" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "1d" }
    );

    console.log("\n📧 LOGIN NOTIFICATION EMAIL SENT ✅");
    console.log(`To: ${email}`);
    console.log(`Subject: Login Successful - Glow Beauty Parlour 🎉`);
    console.log(`Hi ${user.name}, You have logged in at ${new Date().toLocaleString()}\n`);

    res.status(200).json({
      token,
      user: { _id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error ❌" });
  }
});

// Get current user
app.get("/api/auth/me", (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ msg: "No token provided ❌" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
    const user = users.find((u) => u._id === decoded.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found ❌" });
    }

    res.status(200).json({
      user: { _id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(403).json({ msg: "Invalid token ❌" });
  }
});

// ========== SERVICE ROUTES ==========

app.get("/api/services", (req, res) => {
  const services = [
    { _id: "1", name: "Bridal Makeup", price: 5000 },
    { _id: "2", name: "Hair Spa", price: 1500 },
    { _id: "3", name: "Gold Facial", price: 2000 },
    { _id: "4", name: "Party Makeup", price: 2500 },
    { _id: "5", name: "Manicure", price: 800 },
    { _id: "6", name: "Pedicure", price: 900 },
    { _id: "7", name: "Hair Coloring", price: 3000 },
    { _id: "8", name: "Keratin Treatment", price: 6000 },
    { _id: "9", name: "Threading", price: 100 },
  ];
  res.json(services);
});

// ========== BOOKING ROUTES ==========

app.post("/api/bookings", (req, res) => {
  try {
    const booking = {
      _id: String(bookings.length + 1),
      ...req.body,
      status: "Pending",
      createdAt: new Date(),
    };
    bookings.push(booking);

    console.log("\n✅ BOOKING CONFIRMED!");
    console.log(`Service: ${req.body.service}`);
    console.log(`Date: ${req.body.date}`);
    console.log(`Time: ${req.body.time}\n`);

    res.json({ msg: "Booking Confirmed ✅", booking });
  } catch (err) {
    res.status(500).json({ msg: "Error creating booking ❌" });
  }
});

app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

// ========== START SERVER ==========

const PORT = 5000;
app.listen(PORT, () => {
  console.log("\n╔════════════════════════════════════╗");
  console.log("║  🎉 PARLOUR SERVER STARTED! 🎉    ║");
  console.log("║                                    ║");
  console.log(`║  ✅ Server: http://localhost:${PORT}     ║`);
  console.log("║  ✅ No MongoDB needed!             ║");
  console.log("║  ✅ No Gmail setup needed!         ║");
  console.log("║  ✅ Emails show in console ↓       ║");
  console.log("╚════════════════════════════════════╝");
  console.log("\n📋 Demo Credentials:");
  console.log("   Email: demo@example.com");
  console.log("   Password: password123\n");
});
