import { Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Leaf size={25} aria-hidden="true" />
            <span>Siva Plates</span>
          </Link>
          <p>Quality plates for everyday meals and special occasions.</p>
        </div>

        <div className="footer-links">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Your Cart</Link>
        </div>

        <div className="footer-promise">
          <h2>Our promise</h2>
          <p>Carefully selected products</p>
          <p>Easy online ordering</p>
          <p>Cash on delivery</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Siva Plates. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
