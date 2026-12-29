import React from 'react'
import { Link } from 'react-router-dom'
import heroImage from '../assets/luxe-hero.svg'

function Home() {
    return(
        <main className="home-page">
            <img src={heroImage} alt="Gold-accented Zenvora shopping bags" />
            <h1>Style for every day.</h1>
            <p>
                Welcome to our online store! We offer a wide range of products to meet your needs. Browse through our categories and find the perfect items for you. Enjoy a seamless shopping experience with us!
            </p>
            <Link className="shop-button" to="/products">Shop Now</Link>
        </main>
    )
}
export default Home