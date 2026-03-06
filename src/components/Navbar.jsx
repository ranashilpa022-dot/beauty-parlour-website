import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Check if user is logged in
    setIsLoggedIn(!!localStorage.getItem("token"));

    // Listen for auth changes
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("authChange", handleAuthChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("authChange", handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChange"));
    setIsLoggedIn(false);
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="logo">Glow Beauty</div>

      {/* Hamburger */}
      <div 
        className={`hamburger ${menuOpen ? "active" : ""}`} 
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <NavLink to="/" className="nav-item" onClick={() => setMenuOpen(false)}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/services" className="nav-item" onClick={() => setMenuOpen(false)}>Services</NavLink>
        </li>
        {!isLoggedIn ? (
          <>
            <li>
              <NavLink to="/login" className="nav-item" onClick={() => setMenuOpen(false)}>Login</NavLink>
            </li>
            <li>
              <NavLink to="/register" className="nav-item" onClick={() => setMenuOpen(false)}>Register</NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/dashboard" className="nav-item" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
            </li>
            <li>
              <button onClick={handleLogout} className="nav-item logout-nav-btn">
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
