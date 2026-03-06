import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Services.css";

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    setServices([
      { _id: "1", name: "Bridal Makeup", price: 5000, rating: 4.8, image: "/images/image.png" },
      { _id: "2", name: "Hair Spa", price: 1500, rating: 4.5, image: "/images/image copy.png" },
      { _id: "3", name: "Gold Facial", price: 2000, rating: 4.7, image: "/images/image copy 2.png" },
      { _id: "4", name: "Party Makeup", price: 2500, rating: 4.6, image: "/images/image copy 4.png" },
      { _id: "5", name: "Manicure", price: 800, rating: 4.4, image: "/images/image copy 5.png" },
      { _id: "6", name: "Pedicure", price: 900, rating: 4.5, image: "/images/image copy 6.png" },
      { _id: "7", name: "Hair Coloring", price: 3000, rating: 4.6, image: "/images/image copy 7.png" },
      { _id: "8", name: "Keratin Treatment", price: 6000, rating: 4.9, image: "/images/image copy 8.png" },
      { _id: "9", name: "Threading", price: 100, rating: 4.3, image: "/images/image copy 9.png" },
    ]);
  }, []);

  // Check if user is logged in
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <div className="services-container">
      <h2 className="services-title">Our Beauty Services <i className="fa-solid fa-star" style={{color: "pink"}}></i></h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            className="service-card"
            key={service._id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src={service.image} alt={service.name} />
            <h3>{service.name}</h3>
            <p className="price">₹{service.price}</p>
            <p className="rating"><i className="fa-solid fa-star" style={{color: "pink"}}></i> {service.rating}</p>

            {isLoggedIn ? (
              <Link to={`/booking/${service._id}`} className="book-btn">
                Book Now
              </Link>
            ) : (
              <Link to="/login" className="book-btn login-warning">
                Login to Book
              </Link>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Services;