import React, { useState, useEffect } from "react";
import "./Admin.css";

const Admin = () => {
  const [activeSection, setActiveSection] = useState("home");

  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [participation, setParticipation] = useState([]);

  const [newClub, setNewClub] = useState({
    name: "",
    description: "",
    location: "",
    time: "",
    image: "",
  });

  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    location: "",
    time: "",
    image: "",
  });

  useEffect(() => {
    setClubs(JSON.parse(localStorage.getItem("clubs")) || []);
    setEvents(JSON.parse(localStorage.getItem("events")) || []);
    setParticipation(JSON.parse(localStorage.getItem("participation")) || []);
  }, []);

  const saveClubs = (data) => {
    localStorage.setItem("clubs", JSON.stringify(data));
    setClubs(data);
  };

  const saveEvents = (data) => {
    localStorage.setItem("events", JSON.stringify(data));
    setEvents(data);
  };

  const addClub = () => {
    if (!newClub.name.trim()) return alert("Enter club name!");
    const updated = [...clubs, newClub];
    saveClubs(updated);
    setNewClub({ name: "", description: "", location: "", time: "", image: "" });
    alert("Club added successfully!");
  };

  const addEvent = () => {
    if (!newEvent.name.trim()) return alert("Enter event name!");
    const updated = [...events, newEvent];
    saveEvents(updated);
    setNewEvent({ name: "", description: "", location: "", time: "", image: "" });
    alert("Event added successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInAdmin");
    window.location.href = "/login";
  };

  return (
    <div className="user-container">
      
      <nav className="navbar">
        <div className="nav-left">
          <h2>Welcome!</h2>
        </div>

        <div className="nav-right">
          <ul>
            <li className={activeSection === "home" ? "active" : ""} onClick={() => setActiveSection("home")}>Home</li>
            <li className={activeSection === "clubs" ? "active" : ""} onClick={() => setActiveSection("clubs")}>Manage Clubs</li>
            <li className={activeSection === "events" ? "active" : ""} onClick={() => setActiveSection("events")}>Manage Events</li>
            <li className={activeSection === "participation" ? "active" : ""} onClick={() => setActiveSection("participation")}>Student Participation</li>
          </ul>

          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="content">
        
        {activeSection === "home" && (
          <section className="section home">
            <img src="ActivityHublogo.png" className="home-logo" />
            <h1>Admin Dashboard</h1>
            <p>Manage clubs, events & student participation here.</p>
          </section>
        )}

        {activeSection === "clubs" && (
          <section className="section">
            <h2>Manage Clubs</h2>

            <div className="form-box">
              <input
                className="input-box"
                type="text"
                placeholder="Club Name"
                value={newClub.name}
                onChange={(e) => setNewClub({ ...newClub, name: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Description"
                value={newClub.description}
                onChange={(e) => setNewClub({ ...newClub, description: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Location"
                value={newClub.location}
                onChange={(e) => setNewClub({ ...newClub, location: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Time"
                value={newClub.time}
                onChange={(e) => setNewClub({ ...newClub, time: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Image filename"
                value={newClub.image}
                onChange={(e) => setNewClub({ ...newClub, image: e.target.value })}
              />

              <button className="register-btn" onClick={addClub}>Add Club</button>
            </div>
          </section>
        )}

        {activeSection === "events" && (
          <section className="section">
            <h2>Manage Events</h2>

            <div className="form-box">
              <input
                className="input-box"
                type="text"
                placeholder="Event Name"
                value={newEvent.name}
                onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Description"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Time"
                value={newEvent.time}
                onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
              />
              <input
                className="input-box"
                type="text"
                placeholder="Image filename"
                value={newEvent.image}
                onChange={(e) => setNewEvent({ ...newEvent, image: e.target.value })}
              />

              <button className="register-btn" onClick={addEvent}>Add Event</button>
            </div>
          </section>
        )}

        {activeSection === "participation" && (
          <section className="section">
            <h2>Student Participation</h2>

            {participation.length === 0 ? (
              <p>No registrations yet.</p>
            ) : (
              <ul>
                {participation.map((p, index) => (
                  <li key={index}>{p.student} registered for {p.activity}</li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default Admin;
