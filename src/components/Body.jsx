import React from "react";
import "./Body.css";

const services = [
  {
    icon: "🧘",
    title: "Mental Wellness",
    desc: "Guided meditation, stress relief techniques, and mindfulness sessions tailored for every family member.",
  },
  {
    icon: "🥗",
    title: "Nutrition Plans",
    desc: "Personalized meal planning and dietary guidance to keep your family energized and healthy.",
  },
  {
    icon: "🏃",
    title: "Family Fitness",
    desc: "Fun workout routines and activity ideas that the whole family can enjoy together.",
  },
  {
    icon: "💤",
    title: "Sleep Health",
    desc: "Tips and routines to improve sleep quality for kids, teens, and adults alike.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family Counseling",
    desc: "Professional support to strengthen relationships and navigate life's challenges as a unit.",
  },
  {
    icon: "🌱",
    title: "Preventive Care",
    desc: "Health screenings, vaccination schedules, and proactive wellness checkups for every age.",
  },
];

function Body() {
  return (
    <main className="body">
      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-tag">Your family's health, simplified</p>
          <h1 className="hero-title">
            Wellness that <span className="highlight">grows</span> with your family
          </h1>
          <p className="hero-sub">
            From nutrition and fitness to mental health and sleep — we've got
            everything you need to help your family thrive.
          </p>
          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">Explore Services</a>
            <a href="#about" className="btn btn-outline">Learn More</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-blob">
            <span className="hero-emoji">🌿</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services">
        <div className="section-inner">
          <h2 className="section-title">What We Offer</h2>
          <p className="section-sub">
            Holistic wellness programs designed around real family life.
          </p>
          <div className="cards">
            {services.map((s, i) => (
              <div className="card" key={i}>
                <span className="card-icon">{s.icon}</span>
                <h3 className="card-title">{s.title}</h3>
                <p className="card-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="section-inner about-grid">
          <div className="about-text">
            <h2 className="section-title">About Us</h2>
            <p>
              FamilyWell was started by a group of healthcare professionals and
              parents who wanted one place to manage their family's wellbeing —
              without the noise.
            </p>
            <p>
              We believe wellness isn't one-size-fits-all. That's why our
              programs adapt to your family's unique needs, schedules, and goals.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <span className="stat-num">12k+</span>
              <span className="stat-label">Families Served</span>
            </div>
            <div className="stat">
              <span className="stat-num">98%</span>
              <span className="stat-label">Satisfaction Rate</span>
            </div>
            <div className="stat">
              <span className="stat-num">50+</span>
              <span className="stat-label">Expert Advisors</span>
            </div>
            <div className="stat">
              <span className="stat-num">6</span>
              <span className="stat-label">Wellness Programs</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Body;
