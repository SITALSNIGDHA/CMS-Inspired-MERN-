import React from 'react';
import { Link } from 'react-router-dom';
import './Features.css';

function Features() {
  const features = [
    {
      icon: '🎯',
      title: 'Strategic Architecture',
      description: 'Custom ops systems designed specifically for your business model, team structure, and growth stage.',
    },
    {
      icon: '📊',
      title: 'Visibility & Accountability',
      description: 'Know what is happening, who owns what, and where bottlenecks are forming before they become problems.',
    },
    {
      icon: '⚡',
      title: 'Scalable Workflows',
      description: 'Processes that work for 3 people and scale to 30 without breaking or requiring constant founder intervention.',
    },
    {
      icon: '🔄',
      title: 'Seamless Integration',
      description: 'Connect your existing tools (Notion, Airtable, Make, etc.) into a cohesive operational ecosystem.',
    },
    {
      icon: '📈',
      title: 'Growth-Ready Infrastructure',
      description: 'Build once, scale forever. Systems that adapt as you hire, launch products, and enter new markets.',
    },
    {
      icon: '🧠',
      title: 'Knowledge Management',
      description: 'Centralize your processes, documentation, and institutional knowledge so nothing lives only in your head.',
    },
    {
      icon: '👥',
      title: 'Team Enablement',
      description: 'Empower your team to make decisions and take action without waiting for you to be the bottleneck.',
    },
    {
      icon: '🎨',
      title: 'Beautiful & Functional',
      description: 'Systems that are not just powerful, but actually enjoyable to use. Clean interfaces, intuitive flows.',
    },
    {
      icon: '🔒',
      title: 'Security & Compliance',
      description: 'Built-in best practices for data security, access control, and regulatory compliance.',
    },
  ];

  return (
    <div className="features-page">
      <div className="gradient-orb orb-purple"></div>
      <div className="gradient-orb orb-cyan"></div>

      {/* Hero */}
      <section className="features-hero">
        <div className="container">
          <h1 className="fade-in">Features that free founders</h1>
          <p className="hero-subtitle">
            Everything you need to build a business that runs without you — from strategic architecture to team enablement.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-grid-section">
        <div className="container-wide">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <div className="steps-grid">
            <div className="step-card card">
              <div className="step-number">01</div>
              <h3>Discovery Call</h3>
              <p>We understand your business model, current pain points, and where you want to scale.</p>
            </div>
            <div className="step-card card">
              <div className="step-number">02</div>
              <h3>Systems Audit</h3>
              <p>We map your existing workflows, identify bottlenecks, and design custom architecture.</p>
            </div>
            <div className="step-card card">
              <div className="step-number">03</div>
              <h3>Build & Integrate</h3>
              <p>We build your custom ops system and integrate it with your existing tools and team.</p>
            </div>
            <div className="step-card card">
              <div className="step-number">04</div>
              <h3>Train & Scale</h3>
              <p>We train your team, document everything, and ensure you're set up to scale independently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title">The EGO difference</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Battle-tested systems</h3>
              <p>Every template and framework comes from real consulting projects with 6-7 figure businesses.</p>
            </div>
            <div className="benefit-card">
              <h3>Founder-first design</h3>
              <p>Built by operators who've scaled agencies, managed teams, and felt the chaos firsthand.</p>
            </div>
            <div className="benefit-card">
              <h3>Implementation support</h3>
              <p>Not just templates — we help you customize, implement, and train your team.</p>
            </div>
            <div className="benefit-card">
              <h3>Continuous improvement</h3>
              <p>Your systems evolve with your business. We provide ongoing optimization and updates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="features-cta">
        <div className="container">
          <h2>Ready to build your ops architecture?</h2>
          <p>Book a strategic session and we'll design a custom system for your business.</p>
          <Link to="/contact" className="btn btn-primary btn-large">Book Strategic Session</Link>
        </div>
      </section>
    </div>
  );
}

export default Features;

