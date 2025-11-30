import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="gradient-orb orb-orange"></div>
        <div className="gradient-orb orb-cyan"></div>
        <div className="gradient-orb orb-pink"></div>
        
        <div className="container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">
              Your business shouldn't depend on you to survive.
            </h1>
            <p className="hero-subtitle">
              Business ops systems, resources and templates built for founders<br />
              tired of doing everything themselves.
              <br /><br />
              Get custom ops architecture that scales clarity, profit, and<br />
              freedom, whether you're at 6 or 7 figures.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">Design My System</Link>
              <Link to="/modules" className="btn btn-secondary">Explore Templates</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="problem-section">
        <div className="container">
          <p className="section-label">TOOLS DON'T FIX CHAOS. SYSTEMS DO.</p>
          <h2 className="section-title">
            Most founders are the glue holding everything together — every client, every task, every decision still runs through them.
          </h2>
          
          <div className="mission-card">
            <h3>We build the missing layer: Structure.</h3>
            <div className="mission-grid">
              <div className="mission-item">
                <div className="mission-icon">🔒</div>
                <div>
                  <h4>That's not automation.</h4>
                  <h4>That's architecture.</h4>
                  <p>A system where every function is owned, workflows are visible, and your time is spent on growth — not putting out fires.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="value-props">
        <div className="container-wide">
          <div className="grid-3">
            <div className="card">
              <div className="card-icon">📅</div>
              <h3>Beyond automation.</h3>
              <p>Architecture that creates visibility, accountability, and peace of mind.</p>
            </div>
            
            <div className="card">
              <div className="card-icon">👥</div>
              <h3>Built for real founders.</h3>
              <p>Systems that free your time instead of stealing it.</p>
            </div>
            
            <div className="card">
              <div className="card-icon">📊</div>
              <h3>Scalable clarity.</h3>
              <p>A foundation that keeps working even when you're not in the room.</p>
            </div>
          </div>

          <div className="cta-center">
            <Link to="/contact" className="btn btn-primary">Book a 1:1 Systems Session</Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <p className="section-label">FROM CREATIVE AGENCY TO SYSTEMS LAB.</p>
          
          <h2 className="section-title">
            EGO began in 2005 as a digital studio.<br />
            We built hundreds of products, scaled to 80+ people globally, and learned one simple truth — growth without structure collapses.
          </h2>

          <div className="story-grid">
            <div className="story-card card-gold">
              <h3>Today, EGO is not an agency.</h3>
              <p>It's a systems design studio helping founders build businesses that run without them.</p>
            </div>

            <div className="story-card card-dark">
              <h3>From scale to structure.</h3>
              <p>Growth showed us the real bottleneck wasn't sales — it was systems.</p>
            </div>

            <div className="story-card card-dark">
              <h3>From chaos to clarity.</h3>
              <p>We turned operational pain into repeatable architecture.</p>
            </div>

            <div className="story-card card-dark">
              <h3>From service to system.</h3>
              <p>Everything we release is battle-tested in real consulting projects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="tools-section">
        <div className="container">
          <h2 className="section-title">
            Everything we release is built on proven systems we use in real consulting projects.
          </h2>

          <div className="tools-grid">
            <div className="tool-logo">
              <svg width="120" height="40" viewBox="0 0 120 40">
                <text x="10" y="30" fill="white" fontSize="24" fontWeight="600">Notion</text>
              </svg>
            </div>
            <div className="tool-logo">
              <svg width="120" height="40" viewBox="0 0 120 40">
                <text x="10" y="30" fill="white" fontSize="24" fontWeight="600">Make</text>
              </svg>
            </div>
            <div className="tool-logo">
              <svg width="120" height="40" viewBox="0 0 120 40">
                <text x="10" y="30" fill="white" fontSize="24" fontWeight="600">Airtable</text>
              </svg>
            </div>
            <div className="tool-logo">
              <svg width="120" height="40" viewBox="0 0 120 40">
                <text x="10" y="30" fill="white" fontSize="24" fontWeight="600">Webflow</text>
              </svg>
            </div>
            <div className="tool-logo">
              <svg width="120" height="40" viewBox="0 0 120 40">
                <text x="10" y="30" fill="white" fontSize="24" fontWeight="600">Framer</text>
              </svg>
            </div>
          </div>

          <div className="tools-features">
            <div className="card">
              <div className="card-icon">🚀</div>
              <p>Notion systems to run and grow your business with clarity</p>
            </div>
            <div className="card">
              <div className="card-icon">💼</div>
              <p>Frameworks and cheat sheets to identify and fix operational bottlenecks</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container-wide">
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h4>They worked hard to make sure they delivered a quality product</h4>
              <p>The team follows instructions to the letter, carefully producing a high-quality product that meets the requirements laid out before them.</p>
              <div className="testimonial-author">
                <strong>CEO, BabbleStash</strong>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h4>They've been responsive to feedback and are quick to implement</h4>
              <p>EGO's portion of the solution performed smoothly and met the internal staff's expectations. Their willingness to answer any questions kept the project moving forward.</p>
              <div className="testimonial-author">
                <strong>Sean Matthews</strong>
                <span>Cofounder, Left Hook Digital</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h4>Always on top of the work</h4>
              <p>Always on top of the work, always delivered, always what we wanted. Great bunch doing great work, will hire app developers from EGO again.</p>
              <div className="testimonial-author">
                <strong>Oliver Johnson</strong>
                <span>CEO, Point Topic</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <h2>Ready to build systems that scale?</h2>
          <p>Book a strategic session and design your custom ops architecture.</p>
          <Link to="/contact" className="btn btn-primary btn-large">Book Strategic Session</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;

