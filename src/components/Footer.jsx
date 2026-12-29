import React from 'react'
import { Link } from 'react-router-dom'
import logoMark from '../assets/zenvora-mark.svg'
import SocialLinks from './SocialLinks'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="footer-logo" to="/">
            <img className="footer-mark" src={logoMark} alt="" />
            <span>Zenvora</span>
          </Link>
          <p>Everyday finds, made easy.</p>
        </div>

        <div className="footer-links">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/products">Shop products</Link>
          <Link to="/cartdisplay">Your cart</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact us</Link>
        </div>

        <div className="footer-note">
          <span className="footer-note-mark">✦</span>
          <p>Good finds. Great days.</p>
          <span>Thanks for shopping with Zenvora.</span>
        </div>
        <SocialLinks heading="Stay connected" />
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Zenvora</span>
        <span>Made for your everyday.</span>
      </div>
    </footer>
  )
}

export default Footer
