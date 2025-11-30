import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FAQ.css';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      category: 'General',
      questions: [
        {
          q: 'What exactly does EGO do?',
          a: 'We design and implement operational systems that help founders build businesses that run without them. Think of us as architects for your business operations — we create the structure, workflows, and systems that create visibility, accountability, and scalability.'
        },
        {
          q: 'How is this different from hiring a consultant?',
          a: 'Traditional consultants give you a PDF and disappear. We build actual working systems in tools like Notion, Airtable, and Make. You get functional infrastructure, not just recommendations. Plus, everything we build is based on systems we\'ve battle-tested in real businesses.'
        },
        {
          q: 'Do I need to know how to use Notion or Airtable?',
          a: 'Not at all. We handle the technical setup and train your team on how to use everything. Our systems are designed to be intuitive and user-friendly, even for non-technical users.'
        },
      ]
    },
    {
      category: 'Services & Pricing',
      questions: [
        {
          q: 'What services do you offer?',
          a: 'We offer three main services: (1) Custom systems design and implementation, (2) Pre-built operational modules and templates, and (3) Strategic consulting and team training. Each can be standalone or combined based on your needs.'
        },
        {
          q: 'How much does it cost?',
          a: 'Investment depends on scope and complexity. Pre-built modules start at a few hundred dollars. Custom system design typically ranges from $5K-$25K depending on business size and requirements. Book a call and we\'ll provide a custom quote after understanding your needs.'
        },
        {
          q: 'Do you offer payment plans?',
          a: 'Yes! For custom projects over $5K, we offer flexible payment plans and milestone-based pricing. We want to make this accessible to growing businesses.'
        },
        {
          q: 'What\'s your refund policy?',
          a: 'For pre-built modules: 30-day money-back guarantee if they don\'t work for your business. For custom work: we work in milestones with approval at each stage, so you\'re never paying for work you\'re not happy with.'
        },
      ]
    },
    {
      category: 'Process & Timeline',
      questions: [
        {
          q: 'How long does implementation take?',
          a: 'Pre-built modules can be implemented in 1-2 weeks. Custom systems typically take 4-8 weeks depending on complexity. We provide a detailed timeline after the discovery call.'
        },
        {
          q: 'What does the process look like?',
          a: 'It starts with a discovery call where we understand your business, challenges, and goals. Then we audit your current systems, design your custom architecture, build and integrate everything, and finally train your team. You\'re involved at every milestone.'
        },
        {
          q: 'Do you provide ongoing support?',
          a: 'Yes! Every project includes 30 days of post-launch support. After that, we offer monthly retainers for ongoing optimization, updates, and support as your business evolves.'
        },
        {
          q: 'Can you work with our existing tools?',
          a: 'Absolutely. We specialize in integrating with your current tech stack. Whether you\'re using Notion, Airtable, Make, Zapier, Slack, or Google Workspace, we make everything work together seamlessly.'
        },
      ]
    },
    {
      category: 'Results & Expectations',
      questions: [
        {
          q: 'What results can I expect?',
          a: 'Most clients see immediate improvements in visibility and clarity. Within 3-6 months, typical results include: 50%+ reduction in time spent on operations, clearer team accountability, fewer things falling through the cracks, and the founder spending more time on growth instead of firefighting.'
        },
        {
          q: 'Will this work for my industry?',
          a: 'We\'ve worked with clients across professional services, agencies, SaaS companies, e-commerce, coaching, and more. The principles of good ops architecture apply across industries — it\'s about adapting them to your specific model.'
        },
        {
          q: 'What if I don\'t have a team yet?',
          a: 'Perfect time to start! Building systems before you hire means your first team members step into clarity instead of chaos. Many solo founders use our systems to prepare for scaling.'
        },
        {
          q: 'Do you build custom software?',
          a: 'No. We build on proven no-code/low-code tools because they\'re faster, more flexible, and you\'re not locked into custom code. That said, we can integrate with any custom software you already have.'
        },
      ]
    },
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'How do I get started?',
          a: 'Book a free 30-minute strategic session through our contact page. We\'ll discuss your business, current challenges, and see if we\'re a good fit. No pressure, no obligation.'
        },
        {
          q: 'Are you taking new clients?',
          a: 'Yes! We limit concurrent projects to ensure quality, but we typically have availability. Book a call and we\'ll let you know our current timeline.'
        },
        {
          q: 'Do you work internationally?',
          a: 'Absolutely. We\'re based in Hong Kong but work with clients globally across all time zones. Everything is remote-friendly.'
        },
      ]
    },
  ];

  return (
    <div className="faq-page">
      <div className="gradient-orb orb-purple"></div>
      <div className="gradient-orb orb-orange"></div>

      {/* Hero */}
      <section className="faq-hero">
        <div className="container">
          <h1 className="fade-in">Frequently Asked Questions</h1>
          <p className="hero-subtitle">
            Everything you need to know about our services, process, and how we can help scale your business.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="faq-content">
        <div className="container">
          {faqs.map((category, catIndex) => (
            <div key={catIndex} className="faq-category">
              <h2 className="category-title">{category.category}</h2>
              <div className="faq-list">
                {category.questions.map((faq, qIndex) => {
                  const globalIndex = `${catIndex}-${qIndex}`;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div
                      key={qIndex}
                      className={`faq-item card ${isOpen ? 'open' : ''}`}
                      onClick={() => toggleFAQ(globalIndex)}
                    >
                      <div className="faq-question">
                        <h3>{faq.q}</h3>
                        <div className={`faq-icon ${isOpen ? 'rotate' : ''}`}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                      {isOpen && (
                        <div className="faq-answer">
                          <p>{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="faq-cta">
        <div className="container">
          <div className="cta-box card">
            <h2>Still have questions?</h2>
            <p>
              Can't find the answer you're looking for? Book a free strategic session and let's discuss your specific situation.
            </p>
            <Link to="/contact" className="btn btn-primary btn-large">Book Free Session</Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links">
        <div className="container">
          <h2 className="section-title">Explore More</h2>
          <div className="links-grid">
            <Link to="/features" className="link-card card">
              <div className="link-icon">🎯</div>
              <h3>Features</h3>
              <p>Discover all the features that make our systems powerful</p>
            </Link>

            <Link to="/modules" className="link-card card">
              <div className="link-icon">📦</div>
              <h3>Modules</h3>
              <p>Browse our pre-built operational modules and templates</p>
            </Link>

            <Link to="/about" className="link-card card">
              <div className="link-icon">🏢</div>
              <h3>About Us</h3>
              <p>Learn about our journey and what drives us</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FAQ;

