import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Booking.css";

function Booking() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: ""
  });

  const services = [
    { _id: "1", name: "Bridal Makeup", price: 5000 },
    { _id: "2", name: "Hair Spa", price: 1500 },
    { _id: "3", name: "Gold Facial", price: 2000 },
    { _id: "4", name: "Party Makeup", price: 2500 },
    { _id: "5", name: "Manicure", price: 800 },
    { _id: "6", name: "Pedicure", price: 900 },
    { _id: "7", name: "Hair Coloring", price: 3000 },
    { _id: "8", name: "Keratin Treatment", price: 6000 },
    { _id: "9", name: "Threading", price: 100 }
  ];

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to book a service ❗");
      navigate("/login");
      return;
    }

    try {

      const userStr = localStorage.getItem("user");

      if (userStr) {

        const user = JSON.parse(userStr);

        setForm((prev) => ({
          ...prev,
          name: user.name || "",
          email: user.email || ""
        }));

      }

    } catch (err) {

      console.log("Error reading user data");

    }

    const selectedService = services.find((s) => s._id === id);
    setService(selectedService);

  }, [id, navigate]);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleBooking = async (e) => {

    e.preventDefault();

    if (!form.name || !form.email || !form.date || !form.time) {
      alert("Please fill all fields ❗");
      return;
    }

    if (!service) {
      alert("Service not found ❗");
      return;
    }

    const bookingData = {
      name: form.name,
      email: form.email,
      serviceName: service.name,
      price: service.price,
      date: form.date,
      time: form.time
    };

    try {

      const res = await fetch("http://localhost:5000/api/bookings", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(bookingData)

      });

      const data = await res.json();

      if (data.success) {

        alert("Booking Successful ✅");
        navigate("/dashboard");

      } else {

        alert("Booking Failed ❌");

      }

    } catch (error) {

      console.log(error);
      alert("Server Error ❌");

    }

  };

  if (!service) {

    return (
      <div className="booking-container">
        <h2>Loading Service...</h2>
      </div>
    );

  }

  return (

    <div className="booking-container fade-in">

      <div className="booking-card glass-card slide-up">

        <h2>Book {service.name} 💅</h2>

        <p className="service-price">
          Price: ₹{service.price}
        </p>

        <form onSubmit={handleBooking}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            required
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            required
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={form.date}
            required
            onChange={handleChange}
          />

          <input
            type="time"
            name="time"
            value={form.time}
            required
            onChange={handleChange}
          />

          <button type="submit" className="pay-btn">
            Confirm Booking
          </button>

        </form>

      </div>

    </div>

  );

}

export default Booking;