import { Link } from "react-router-dom";
import { color, motion } from "framer-motion";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="overlay">
        <motion.div
          className="home-content"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>
            Welcome to <span>Glow Beauty Parlour</span> <i className="fa-solid fa-star" style={{color: "pink"}}></i>
          </h1>

          <p>
            Experience luxury beauty services with professional experts.
            Book appointments easily and glow with confidence.
          </p>

          <div className="home-buttons">
            <Link to="/services">
              <button className="primary-btn">View Services</button>
            </Link>

            <Link to="/login">
              <button className="secondary-btn">Login</button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
