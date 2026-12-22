import { Leaf, PackageCheck, ShieldCheck, ShoppingBasket } from 'lucide-react'
import { Link } from 'react-router-dom'
import './About.css'

const companyDetails = [
  { label: 'Company', value: 'Siva Plates' },
  { label: 'What we offer', value: 'Disposable paper plates' },
  { label: 'How to order', value: 'Browse products and order online' },
  { label: 'Payment option', value: 'Cash on delivery' },
]

const values = [
  {
    icon: Leaf,
    title: 'Quality first',
    description: 'We focus on offering carefully selected plates for meals and gatherings.',
  },
  {
    icon: ShoppingBasket,
    title: 'Simple shopping',
    description: 'Find plate options, add them to your cart, and place your order online.',
  },
  {
    icon: ShieldCheck,
    title: 'Pay on delivery',
    description: 'Choose cash on delivery and pay when your order arrives.',
  },
]

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <span className="about-eyebrow">ABOUT SIVA PLATES</span>
          <h1>Thoughtful essentials for every table.</h1>
          <p>
            We make it easy to find quality disposable plates for everyday
            meals, family gatherings, and special occasions.
          </p>
          <Link to="/products" className="primary-btn">
            Explore our products
          </Link>
        </div>
        <div className="about-hero-mark" aria-hidden="true">
          <Leaf />
          <span>Siva Plates</span>
        </div>
      </section>

      <section className="about-intro">
        <div className="about-section-heading">
          <span className="about-eyebrow">WHO WE ARE</span>
          <h2>A straightforward way to shop for plates.</h2>
        </div>
        <div className="about-intro-copy">
          <p>
            Siva Plates is an online store focused on disposable paper plates.
            Our goal is to make choosing and ordering the right plates clear
            and convenient.
          </p>
          <p>
            Explore our available sizes, review the product details, and add
            what you need to your cart. Cash on delivery is available for
            orders placed through the store.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-section-heading">
          <span className="about-eyebrow">THE SIVA PLATES DIFFERENCE</span>
          <h2>Shopping made simple</h2>
        </div>
        <div className="about-value-grid">
          {values.map(({ icon: Icon, title, description }) => (
            <article className="about-value-card" key={title}>
              <span className="about-value-icon">
                <Icon size={23} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="company-info">
        <div className="company-info-heading">
          <span className="company-info-icon">
            <PackageCheck size={24} aria-hidden="true" />
          </span>
          <div>
            <span className="about-eyebrow">COMPANY PROFILE</span>
            <h2>Company information</h2>
          </div>
        </div>
        <dl>
          {companyDetails.map(({ label, value }) => (
            <div className="company-info-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-cta">
        <div>
          <h2>Ready to find the right plates?</h2>
          <p>Browse the products available at Siva Plates.</p>
        </div>
        <Link to="/products" className="about-cta-link">
          Shop products
        </Link>
      </section>
    </main>
  )
}

export default About
