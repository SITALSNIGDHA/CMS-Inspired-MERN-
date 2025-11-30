import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="gradient-orb orb-purple"></div>
      <div className="gradient-orb orb-cyan"></div>
      <div className="gradient-orb orb-orange"></div>

      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <p className="section-label fade-in">FROM CREATIVE AGENCY TO SYSTEMS LAB</p>
          <h1 className="fade-in">
            EGO began in 2005 as a digital studio.<br />
            We built hundreds of products, scaled to 80+ people globally, and learned one simple truth —<br />
            <span className="highlight">growth without structure collapses.</span>
          </h1>
        </div>
      </section>

      {/* Transformation Story */}
      <section className="transformation-section">
        <div className="container">
          <div className="transformation-grid">
            <div className="transform-card card card-gold">
              <h3>Today, EGO is not an agency.</h3>
              <p>It's a systems design studio helping founders build businesses that run without them.</p>
            </div>

            <div className="transform-card card">
              <h3>From scale to structure.</h3>
              <p>Growth showed us the real bottleneck wasn't sales — it was systems.</p>
            </div>

            <div className="transform-card card">
              <h3>From chaos to clarity.</h3>
              <p>We turned operational pain into repeatable architecture.</p>
            </div>

            <div className="transform-card card">
              <h3>From service to system.</h3>
              <p>Everything we release is battle-tested in real consulting projects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p className="large-text">
              We believe founders should build businesses that scale without sacrificing their sanity, their time, or their freedom.
            </p>
            <p>
              Too many talented entrepreneurs become prisoners of their own success — trapped in the day-to-day, unable to step back because everything depends on them.
            </p>
            <p>
              We're here to change that. By designing operational systems that create visibility, accountability, and autonomy, we help founders build businesses that truly work for them.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-card card">
              <div className="value-icon">🎯</div>
              <h3>Clarity over complexity</h3>
              <p>We believe the best systems are simple, transparent, and easy to understand. No unnecessary complexity.</p>
            </div>

            <div className="value-card card">
              <div className="value-icon">🔧</div>
              <h3>Function over form</h3>
              <p>Beautiful is good, but functional is essential. Our systems work first, look good second.</p>
            </div>

            <div className="value-card card">
              <div className="value-icon">🚀</div>
              <h3>Action over theory</h3>
              <p>We're operators, not consultants. Every recommendation comes from real-world implementation.</p>
            </div>

            <div className="value-card card">
              <div className="value-icon">🤝</div>
              <h3>Partnership over projects</h3>
              <p>We're not here to deliver and disappear. We build long-term relationships with our clients.</p>
            </div>

            <div className="value-card card">
              <div className="value-icon">📈</div>
              <h3>Scale over speed</h3>
              <p>Quick fixes break. We build systems that last and scale with your business.</p>
            </div>

            <div className="value-card card">
              <div className="value-icon">🧠</div>
              <h3>Learning over knowing</h3>
              <p>Business evolves. We stay curious, keep learning, and continuously improve our methods.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2005</div>
              <div className="timeline-content card">
                <h3>The Beginning</h3>
                <p>Started as a creative digital studio, building websites and digital products for clients worldwide.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2010</div>
              <div className="timeline-content card">
                <h3>Rapid Growth</h3>
                <p>Scaled to 30+ team members, working with major brands and startups across multiple continents.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2015</div>
              <div className="timeline-content card">
                <h3>The Pain Point</h3>
                <p>Hit 80+ people and realized our biggest challenge wasn't finding clients — it was operational chaos.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2018</div>
              <div className="timeline-content card">
                <h3>The Pivot</h3>
                <p>Rebuilt our entire operations from the ground up. Created systems that actually worked.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2020</div>
              <div className="timeline-content card">
                <h3>Sharing Solutions</h3>
                <p>Started consulting with other founders, helping them avoid the mistakes we made.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2024</div>
              <div className="timeline-content card">
                <h3>Systems Lab</h3>
                <p>Fully transformed into a systems design studio, releasing templates, frameworks, and custom solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Want to build systems that scale?</h2>
          <p>Let's design your custom ops architecture together.</p>
          <Link to="/contact" className="btn btn-primary btn-large">Book a Session</Link>
        </div>
      </section>
    </div>
  );
}

export default About;

