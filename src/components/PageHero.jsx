import React from 'react'
import heroArtwork from '../assets/luxe-hero.svg'

function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <span className="page-hero-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <img src={heroArtwork} alt="" />
    </section>
  )
}

export default PageHero
