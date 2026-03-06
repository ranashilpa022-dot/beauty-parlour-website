import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";


function Dashboard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [userData, setUserData] = useState(null);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch user data
  useEffect(() => {
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        setUserData(JSON.parse(userStr));
      }
    } catch (err) {
      console.log("Error loading user data");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/services");
        setServices(res.data);
      } catch (err) {
        console.log("Error fetching services");
      }
    };
    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-content">
          <div style={{ textAlign: "center", color: "white", paddingTop: "100px" }}>
            <h2><i class="fa-solid fa-hourglass"></i> Loading...</h2>
          </div>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChange"));
    navigate("/login");
  };

  const handleBookService = (serviceId, serviceName, price) => {
    navigate(`/booking/${serviceId}`);
  };

  return (
    <div className="dashboard-container">
      {/* ===== SIDEBAR ===== */}
      <div className="glass-sidebar">
        <h2 className="logo">💄 Glow Beauty</h2>

        {/* User Profile Card */}
        {userData && (
          <div className="user-profile-card">
            <div className="profile-avatar"><i className="fa-solid fa-user"></i></div>
            <h4>{userData.name}</h4>
            <p>{userData.email}</p>
            <div className="profile-divider"></div>
          </div>
        )}

        {/* Navigation */}
        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <i className="fa-solid fa-user"></i> My Profile
          </button>
          <button
            className={`nav-item ${activeTab === "bookings" ? "active" : ""}`}
            onClick={() => setActiveTab("bookings")}
          >
            <i className="fa-solid fa-book"></i> My Bookings
          </button>
          <button
            className={`nav-item ${activeTab === "services" ? "active" : ""}`}
            onClick={() => setActiveTab("services")}
          >
            <i className="fa-solid fa-star"></i> Services
          </button>
          <button
            className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
            onClick={() => setActiveTab("settings")}
          >
            <i className="fa-solid fa-gear"></i> Settings
          </button>
        </nav>

        {/* Logout Button */}
        <button className="logout-btn" onClick={handleLogout}>
          <i className="fa-solid fa-sign-out-alt"></i> Logout
        </button>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header glass-card">
          <div>
            <h1>Welcome Back, {userData?.name}! <i className="fa-solid fa-star"></i></h1>
            <p>Explore our premium beauty services</p>
          </div>
        </div>

        {/* ===== PROFILE TAB ===== */}
        {activeTab === "profile" && (
          <div className="tab-content">
            <div className="profile-section">
              <div className="glass-card profile-card">
                <div className="profile-header">
                  <div className="profile-avatar-large"><i class="fa-solid fa-user"style={{color: "black"}}></i></div>
                  <div className="profile-info">
                    <h2>{userData?.name}</h2>
                    <p className="email">{userData?.email}</p>
                  </div>
                </div>

                <div className="profile-details">
                  <div className="detail-group">
                    <label> Full Name</label>
                    <p>{userData?.name}</p>
                  </div>
                  <div className="detail-group">
                    <label><i class="fa-solid fa-envelope"></i> Email Address</label>
                    <p>{userData?.email}</p>
                  </div>
                  <div className="detail-group">
                    <label><i className="fa-solid fa-mobile-alt"></i> Member Since</label>
                    <p>February 2026</p>
                  </div>
                </div>

                <button className="edit-btn"><i className="fa-solid fa-pen"></i> Edit Profile</button>
              </div>
            </div>
          </div>
        )}

        {/* ===== BOOKINGS TAB ===== */}
        {activeTab === "bookings" && (
          <div className="tab-content">
            <h2 className="section-title"><i className="fa-solid fa-book"></i> My Bookings</h2>
            {bookings.length === 0 ? (
              <div className="glass-card empty-state">
                <div style={{ textAlign: "center", padding: "40px" }}>
                  <p style={{ fontSize: "48px", marginBottom: "10px" }}>📭</p>
                  <p>No bookings yet</p>
                  <p style={{ color: "#aaa", fontSize: "14px" }}>
                    Book a service to see it here!
                  </p>
                </div>
              </div>
            ) : (
              <div className="bookings-grid">
                {bookings.map((booking) => (
                  <div key={booking._id} className="glass-card booking-card">
                    <h3>{booking.service}</h3>
                    <p><i className="fa-solid fa-calendar"></i> {booking.date}</p>
                    <p><i className="fa-solid fa-clock"></i> {booking.time}</p>
                    <span className={`status-badge ${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== SERVICES TAB ===== */}
        {activeTab === "services" && (
          <div className="tab-content">
            <h2 className="section-title">✨ Our Beauty Services</h2>
            <div className="services-grid">
              {services.map((service) => (
                <div key={service._id} className="glass-card service-card">
                  <div className="service-icon"><i className="fa-solid fa-spa"></i></div>
                  <h3>{service.name}</h3>
                  <p className="price">₹{service.price}</p>
                  <button
                    className="book-btn"
                    onClick={() => handleBookService(service._id, service.name, service.price)}
                  >
                    Book Now →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== SETTINGS TAB ===== */}
        {activeTab === "settings" && (
          <div className="tab-content">
            <h2 className="section-title"><i className="fa-solid fa-gear"></i> Settings</h2>
            <div className="settings-section">
              <div className="glass-card settings-card">
                <h3><i class="fa-solid fa-key"></i> Password</h3>
                <p>Change your password to keep your account secure</p>
                <button className="settings-btn">Change Password</button>
              </div>

              <div className="glass-card settings-card">
                <h3><i className="fa-solid fa-bell"></i> Notifications</h3>
                <p>Manage your notification preferences</p>
                <button className="settings-btn">Manage Notifications</button>
              </div>

              <div className="glass-card settings-card danger">
                <h3><i className="fa-solid fa-trash"></i> Delete Account</h3>
                <p>Permanently delete your account and all data</p>
                <button className="settings-btn danger">Delete Account</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
