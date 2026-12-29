import React from 'react'
import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks'
import aboutImage from '../assets/luxe-hero.svg'

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-eyebrow">A little about us</span>
        <h1>Everyday shopping, made a little easier.</h1>
        <p>
          Zenvora is a place to explore useful finds across categories, compare
          your favorites, and enjoy a simple way to shop online.
        </p>
        <Link className="shop-button" to="/products">Explore products</Link>
        <img
          className="about-illustration"
          src={aboutImage}
          alt="Illustration of Zenvora shopping bags"
        />
      </section>

      <section className="about-values" aria-label="What matters to us">
        <article className="about-value">
          <span>01</span>
          <h2>Discover</h2>
          <p>Browse a range of products and find something that fits your day.</p>
        </article>
        <article className="about-value">
          <span>02</span>
          <h2>Keep it simple</h2>
          <p>Clear product details help you decide what belongs in your cart.</p>
        </article>
        <article className="about-value">
          <span>03</span>
          <h2>Shop your way</h2>
          <p>Explore categories at your own pace and come back whenever you like.</p>
        </article>
      </section>
      <SocialLinks heading="Connect with Zenvora" />
    </main>
  )
}

export default About
