import React, { useState } from "react";
import "./User.css";

const User = () => {
  const [activeSection, setActiveSection] = useState("home");

  // ---- Clubs ----
  const clubs = [
    {
      name: "Coding Club",
      description: "Enhance your programming skills and participate in hackathons.",
      location: "Lab Block - Room 204",
      time: "Every Tuesday, 4:00 PM",
      image: "code.png",
    },
    {
      name: "Music Club",
      description: "Perform and collaborate with fellow musicians.",
      location: "Auditorium",
      time: "Fridays, 5:00 PM",
      image: "music.png",
    },
    {
      name: "Dance Club",
      description: "Showcase your dance skills and participate in competitions.",
      location: "Cultural Hall",
      time: "Wednesdays, 6:00 PM",
      image: "dance.png",
    },
    {
      name: "Photography Club",
      description: "Capture moments and learn creative photography techniques.",
      location: "Visual Arts Room",
      time: "Saturdays, 3:00 PM",
      image: "photo.png",
    },
    {
      name: "Drama Club",
      description: "Act, direct, and perform in plays and theater productions.",
      location: "Main Auditorium",
      time: "Thursdays, 5:30 PM",
      image: "drama.png",
    },
    {
      name: "Art Club",
      description: "Express creativity through sketching, painting, and design.",
      location: "Art Studio - Block A",
      time: "Mondays, 3:00 PM",
      image: "art.png",
    },
    {
      name: "Robotics Club",
      description: "Build and program robots to compete in challenges.",
      location: "Innovation Lab",
      time: "Fridays, 4:30 PM",
      image: "robotics.png",
    },
    {
      name: "Literary Club",
      description: "Express ideas through debates, poetry, and creative writing.",
      location: "Library Conference Hall",
      time: "Tuesdays, 5:00 PM",
      image: "literacy.png",
    },
    {
      name: "Eco Club",
      description: "Promote sustainability and environmental awareness.",
      location: "Green Corner",
      time: "Wednesdays, 4:00 PM",
      image: "eco.png",
    },
    {
      name: "Culinary Club",
      description: "Learn new recipes and participate in cooking contests.",
      location: "Cafeteria Hall",
      time: "Saturdays, 11:00 AM",
      image: "culinary.png",
    },
  ];

  // ---- Events ----
  const events = [
    {
      name: "Tech Fest 2025",
      description: "Festival of innovation, coding, and robotics.",
      location: "Main Ground",
      time: "Nov 20, 2025 | 9:00 AM - 6:00 PM",
      image: "techfest.png",
    },
    {
      name: "Cultural Night",
      description: "Dance, drama, and music performances.",
      location: "Open Air Theatre",
      time: "Dec 10, 2025 | 6:00 PM",
      image: "cultural.png",
    },
    {
      name: "Hackathon 2.0",
      description: "24-hour coding marathon for problem solvers.",
      location: "Innovation Block",
      time: "Jan 5, 2026 | 8:00 AM",
      image: "hackaton.png",
    },
    {
      name: "Sports Meet",
      description: "Annual inter-departmental sports competitions.",
      location: "Sports Complex",
      time: "Feb 2, 2026 | 7:00 AM",
      image: "annual.png",
    },
    {
      name: "Art Exhibition",
      description: "Showcase of paintings, crafts, and sculptures.",
      location: "Art Gallery Block",
      time: "Mar 15, 2026 | 10:00 AM",
      image: "art.png",
    },
    {
      name: "Eco Awareness Drive",
      description: "Campus-wide cleanup and tree plantation event.",
      location: "Campus Garden",
      time: "Apr 10, 2026 | 9:00 AM",
      image: "eco.png",
    },
    {
      name: "Food Carnival",
      description: "Enjoy cuisines from different regions prepared by students.",
      location: "Cafeteria",
      time: "May 12, 2026 | 11:00 AM",
      image: "food.png",
    },
    {
      name: "Literature Week",
      description: "Competitions for essays, poetry, and storytelling.",
      location: "Library Hall",
      time: "Jun 21, 2026 | 10:00 AM",
      image: "week.png",
    },
    {
      name: "Photography Contest",
      description: "Submit your best captures and win exciting prizes.",
      location: "Visual Arts Hall",
      time: "Jul 10, 2026 | 3:00 PM",
      image: "photo.png",
    },
    {
      name: "Drama Festival",
      description: "Annual stage performances and one-act plays.",
      location: "Main Auditorium",
      time: "Aug 25, 2026 | 5:00 PM",
      image: "drama.png",
    },
  ];

  const renderCards = (items) =>
    items.map((item, index) => (
      <div className="card" key={index}>
        <img src={item.image} alt={item.name} />
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <p><strong>📍 Location:</strong> {item.location}</p>
        <p><strong>🕒 Time:</strong> {item.time}</p>
        <button className="register-btn">Register</button>
      </div>
    ));
    const handleLogout = () => {
  // Optional: clear any stored login/session data
  localStorage.removeItem("loggedInUser");
  
  // Redirect to login page (or home)
  window.location.href = "/login"; 
};


  return (
    <div className="user-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <h2>Welcome!</h2>
        </div>
        <div className="nav-right">
          <ul>
            <li className={activeSection === "home" ? "active" : ""} onClick={() => setActiveSection("home")}>Home</li>
            <li className={activeSection === "clubs" ? "active" : ""} onClick={() => setActiveSection("clubs")}>Clubs</li>
            <li className={activeSection === "events" ? "active" : ""} onClick={() => setActiveSection("events")}>Events</li>
            <li className={activeSection === "about" ? "active" : ""} onClick={() => setActiveSection("about")}>About</li>
          </ul>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>

        </div>
      </nav>

      {/* Section Content */}
      <div className="content">
        {activeSection === "home" && (
          <section className="section home">
            <img
      src="ActivityHublogo.png"
      alt="ActivityHub Logo"
      className="home-logo"
    />
            <h1>Welcome to the ActivityHub 🎉</h1>
            <p>Join clubs, register for events, and make your campus life exciting!</p>
          </section>
        )}

        {activeSection === "clubs" && (
          <section className="section">
            <h2>Explore Clubs</h2>
            <div className="grid">{renderCards(clubs)}</div>
          </section>
        )}

        {activeSection === "events" && (
          <section className="section">
            <h2>Upcoming Events</h2>
            <div className="grid">{renderCards(events)}</div>
          </section>
        )}

        {activeSection === "about" && (
  <section className="section about">
    <h2>About ActivityHub</h2>
    <p>
      <strong>ActivityHub</strong> is an interactive platform designed to bring
      students closer to campus life. Whether you’re passionate about technology,
      art, culture, or innovation — ActivityHub provides a one-stop space where
      every student can discover and participate in activities that align with
      their interests.
    </p>

    <h3>🌟 Our Mission</h3>
    <p>
      We aim to create a vibrant, connected, and engaged student community. By
      bridging the gap between clubs, event organizers, and students, ActivityHub
      ensures that every learner gets the opportunity to explore their potential
      beyond academics.
    </p>

    <h3>💡 What You Can Do</h3>
    <ul>
      <li>🔍 Explore a wide range of student clubs across different domains.</li>
      <li>🎟️ Register for exciting upcoming events and competitions.</li>
      <li>🤝 Connect with like-minded peers who share your passions.</li>
      <li>🗓️ Stay updated on campus happenings with real-time event details.</li>
      <li>🏆 Participate in challenges, fests, and cultural programs to showcase your talent.</li>
    </ul>

    <h3>🚀 Why ActivityHub?</h3>
    <p>
      Managing and keeping track of college activities can be overwhelming —
      that’s where ActivityHub steps in. With a clean, easy-to-use interface, you
      can explore everything happening around your campus without missing a single
      opportunity. The portal is designed to encourage collaboration, creativity,
      and participation.
    </p>

    <h3>🎯 Our Vision</h3>
    <p>
      To build an inclusive campus culture where every student can discover,
      engage, and grow through extracurricular experiences. ActivityHub aims to
      empower students to become active participants in shaping their own learning
      journey.
    </p>

    <h3>🌐 Future Enhancements</h3>
    <ul>
      <li>📅 Personalized dashboards with event reminders and schedules.</li>
      <li>💬 Interactive discussion forums for club members.</li>
      <li>📸 Media gallery showcasing past event highlights.</li>
      <li>🎓 Integration with student profiles for achievement tracking.</li>
      <li>📢 Notifications for upcoming events and registration deadlines.</li>
    </ul>

    <p>
      With ActivityHub, the college experience goes beyond classrooms — it’s about
      building memories, connections, and skills that last a lifetime. Whether
      you're a fresher discovering new interests or a senior looking to lead and
      inspire, ActivityHub is your gateway to a more dynamic and fulfilling campus
      life.
    </p>
  </section>
)}

      </div>
    </div>
  );
};

export default User;
