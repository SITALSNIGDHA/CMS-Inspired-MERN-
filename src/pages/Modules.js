import React from 'react';
import { Link } from 'react-router-dom';
import './Modules.css';

function Modules() {
  const modules = [
    {
      icon: '📋',
      title: 'Project Management Hub',
      description: 'Complete Notion workspace for managing projects, tasks, timelines, and client deliverables.',
      features: ['Task tracking', 'Timeline views', 'Resource allocation', 'Client portals'],
    },
    {
      icon: '💰',
      title: 'Financial Operations',
      description: 'Track revenue, expenses, invoicing, and financial forecasting in one centralized system.',
      features: ['Revenue tracking', 'Expense management', 'Invoice templates', 'P&L dashboards'],
    },
    {
      icon: '👥',
      title: 'Team & HR System',
      description: 'Manage hiring, onboarding, team directory, performance reviews, and team knowledge.',
      features: ['Hiring pipeline', 'Onboarding flows', 'Performance reviews', 'Team directory'],
    },
    {
      icon: '📊',
      title: 'CRM & Sales Pipeline',
      description: 'Track leads, manage deals, automate follow-ups, and close more business.',
      features: ['Lead tracking', 'Deal pipeline', 'Email automation', 'Sales analytics'],
    },
    {
      icon: '📝',
      title: 'Content & Marketing',
      description: 'Plan, create, and publish content across all your marketing channels from one hub.',
      features: ['Content calendar', 'Publishing workflows', 'Asset library', 'Campaign tracking'],
    },
    {
      icon: '🎓',
      title: 'Knowledge Base',
      description: 'Centralize all company documentation, SOPs, and institutional knowledge.',
      features: ['Process documentation', 'SOPs library', 'Training materials', 'Wiki system'],
    },
    {
      icon: '🤝',
      title: 'Client Management',
      description: 'Manage client relationships, projects, communication, and satisfaction tracking.',
      features: ['Client profiles', 'Project tracking', 'Communication logs', 'Satisfaction surveys'],
    },
    {
      icon: '⚙️',
      title: 'Operations Dashboard',
      description: 'Executive overview of all key metrics, KPIs, and operational health indicators.',
      features: ['KPI tracking', 'Real-time metrics', 'Custom reports', 'Alerts & notifications'],
    },
    {
      icon: '🚀',
      title: 'Product Launch System',
      description: 'Plan, execute, and track product launches from ideation to post-launch analysis.',
      features: ['Launch checklist', 'Timeline management', 'Task coordination', 'Results tracking'],
    },
  ];

  return (
    <div className="modules-page">
      <div className="gradient-orb orb-orange"></div>
      <div className="gradient-orb orb-pink"></div>

      {/* Hero */}
      <section className="modules-hero">
        <div className="container">
          <h1 className="fade-in">Pre-built systems that plug right in</h1>
          <p className="hero-subtitle">
            Battle-tested templates and modules you can implement today. Each system is built on tools you already use.
          </p>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="modules-grid-section">
        <div className="container-wide">
          <div className="modules-grid">
            {modules.map((module, index) => (
              <div key={index} className="module-card card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="module-icon">{module.icon}</div>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <ul className="module-features">
                  {module.features.map((feature, idx) => (
                    <li key={idx}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.5 4L6 11.5L2.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="module-cta">Get this module →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="integration-section">
        <div className="container">
          <h2 className="section-title">Built for the tools you already use</h2>
          <p className="section-subtitle">
            All modules integrate seamlessly with your existing tech stack
          </p>
          <div className="tools-showcase">
            <div className="tool-badge">Notion</div>
            <div className="tool-badge">Airtable</div>
            <div className="tool-badge">Make</div>
            <div className="tool-badge">Zapier</div>
            <div className="tool-badge">Slack</div>
            <div className="tool-badge">Google Workspace</div>
            <div className="tool-badge">Webflow</div>
            <div className="tool-badge">Framer</div>
          </div>
        </div>
      </section>

      {/* Customization Section */}
      <section className="customization-section">
        <div className="container">
          <div className="custom-grid">
            <div className="custom-content">
              <h2>Need something custom?</h2>
              <p>
                While our pre-built modules cover 80% of what most businesses need, we know every business is unique.
              </p>
              <p>
                Book a strategic session and we'll design a custom ops architecture tailored specifically to your business model, team, and growth goals.
              </p>
              <Link to="/contact" className="btn btn-primary">Design Custom System</Link>
            </div>
            <div className="custom-visual card">
              <div className="visual-item">
                <span className="visual-icon">🎯</span>
                <span>Custom workflows</span>
              </div>
              <div className="visual-item">
                <span className="visual-icon">🔧</span>
                <span>Tailored integrations</span>
              </div>
              <div className="visual-item">
                <span className="visual-icon">📈</span>
                <span>Scalable architecture</span>
              </div>
              <div className="visual-item">
                <span className="visual-icon">👥</span>
                <span>Team training</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="modules-cta">
        <div className="container">
          <h2>Ready to implement these systems?</h2>
          <p>Get access to all modules or book a session to customize them for your business.</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary btn-large">Get All Modules</Link>
            <Link to="/contact" className="btn btn-secondary btn-large">Book Consultation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Modules;

