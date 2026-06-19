import './WhyChooseUs.css';

// Feature data — easy to add more features here
const FEATURES = [
  {
    id: 1,
    icon: '🚚',
    title: 'Fast Delivery',
    description: 'Get your orders delivered to your doorstep in as little as 2 days. Track your package every step of the way.',
    highlight: '#14b8a6',
  },
  {
    id: 2,
    icon: '🔒',
    title: 'Secure Checkout',
    description: 'Your payment information is 100% safe. We use industry-standard encryption to protect every transaction.',
    highlight: '#6366f1',
  },
  {
    id: 3,
    icon: '↩️',
    title: 'Easy Returns',
    description: "Not satisfied? Return anything within 30 days — no questions asked. We'll refund you in full, every time.",
    highlight: '#f59e0b',
  },
];

export function WhyChooseUs() {
  return (
    <section className="why">
      <div className="why-container">
        <div className="section-header">
          <span className="section-tag">Why Us</span>
          <h2 className="section-title">Why Choose Us?</h2>
          <p className="section-subtitle">We make shopping easy, safe, and enjoyable</p>
        </div>

        <div className="why-grid">
          {FEATURES.map((feature) => (
            <div key={feature.id} className="why-card">
              <div
                className="why-icon-wrap"
                style={{ background: `${feature.highlight}15` }}
              >
                <span className="why-icon">{feature.icon}</span>
              </div>
              <h3 className="why-title" style={{ color: feature.highlight }}>
                {feature.title}
              </h3>
              <p className="why-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
