import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../Context/CartContext'
import logoMark from '../assets/zenvora-mark.svg'

function Navbar() {
    let islogin=localStorage.getItem("islogin");
    let nav= useNavigate();
    let { cart } = useContext(CartContext);
    function removeuser(){
        localStorage.removeItem("islogin");
        nav("/login");
    }
    return (
        <header className="navbar-wrapper">
            <nav className="main-navbar" aria-label="Main navigation">
                <Link className="brand" to="/">
                    <img className="brand-mark" src={logoMark} alt="" />
                    <span className="brand-wordmark">Zenvora</span>
                </Link>
                <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link className="cart-link" to="/cartdisplay">Cart ({cart.reduce((total, item) => total + (item.quantity || 1), 0)})</Link>
                <Link to="/chatbot">Chatbot</Link>
                {
                islogin==null?<Link to="/login">Login</Link>: <button className="logout-button" onClick={removeuser}>Logout</button>
             }
                <Link to="/register">Register</Link>
                </div>
            </nav>
        </header>
    )
}

export default Navbar