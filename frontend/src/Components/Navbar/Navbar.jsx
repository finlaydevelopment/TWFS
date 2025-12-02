import React, { useContext, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import logo from '../Assets/logo.svg';
import cart_icon from '../Assets/cart-shopping-solid.svg';
import Phone from '../Assets/phone-solid-white.svg';
import location from '../Assets/location-dot-solid.svg';
import { ShopContext } from '../../Context/ShopContext';
import dropdown from '../Assets/menu_burger.svg';
import SearchBar from '../SearchBar/SearchBar';

const Navbar = () => {
    const [menu, setMenu] = useState("home");
    const { getTotalCartItems } = useContext(ShopContext);
    const menuRef = useRef();
    const navigate = useNavigate(); // useNavigate hook for navigation

    const dropdown_toggle = (e) => {
        menuRef.current.classList.toggle('nav-menu-visible');
        e.target.classList.toggle('open');
    };

    const handleCartClick = () => {
        if (localStorage.getItem('auth-token')) {
            navigate('/cart');
        } else {
            navigate('/login');
        }
    };
    const announcementText = "WEBSITE UNDER MAINTENANCE - SOME FEATURES MAY NOT WORK AS EXPECTED --- FOUND A BUG? - EMAIL: sales@tileswoodfloorni.com";
    return (
        <div className='navbar'>
            <div className="announcement">
                <p data-text={announcementText}>{announcementText}</p>
            </div>
            <div className="upper-nav">
                <div className="upper-left-nav">
                    <a href="tel:02891225400" className="phone-link">
                        <img style={{ verticalAlign: 'middle' }} src={Phone} alt="Phone icon" />
                        <span className='medium-bold'>CALL 02891225400</span>
                    </a>
                </div>
                <div onClick={() => { setMenu("Our Stores") }} className="upper-right-nav">
                    <Link className='upper-nav-bar-link' to='/our-stores'>
                        <img src={location} alt="Location icon" />
                        <p>Our Stores</p>
                    </Link>
                </div>
            </div>
            <div className="middle-nav">
                <div onClick={() => { setMenu("home") }} className="nav-logo">
                    <Link className='nav-bar-link' to='/'>
                        <img src={logo} alt="Tiles & Wood Floor Store Logo" />
                    </Link>
                </div>
                <img onClick={dropdown_toggle} src={dropdown} className='nav-dropdown' alt="Dropdown icon" />
                <ul ref={menuRef} className="nav-menu">
                    <li onClick={() => { setMenu("home") }}><Link className='nav-bar-link' to='/'>Home</Link>{menu === "home" ? <hr /> : null}</li>
                    <li onClick={() => { setMenu("tiles") }}><Link className='nav-bar-link' to='/tiles'>Tiles</Link>{menu === "tiles" ? <hr /> : null}</li>
                    <li onClick={() => { setMenu("Laminate") }}><Link className='nav-bar-link' to='/laminate'>Laminate</Link>{menu === "Laminate" ? <hr /> : null}</li>
                    <li onClick={() => { setMenu("Real Wood") }}><Link className='nav-bar-link' to='/real-wood'>Real Wood</Link>{menu === "Real Wood" ? <hr /> : null}</li>
                    <li onClick={() => { setMenu("Gallery") }}><Link className='nav-bar-link' to='/gallery'>Gallery</Link>{menu === "Gallery" ? <hr /> : null}</li>
                    <SearchBar />
                </ul>
                <div className="nav-login-cart">
                    {localStorage.getItem('auth-token') ?
                        <button onClick={() => { localStorage.removeItem('auth-token'); window.location.replace('/') }}>Logout</button>
                        : <Link style={{ textDecoration: 'none' }} to='/login'><button>Login</button></Link>}
                    <div onClick={handleCartClick} style={{ cursor: 'pointer' }}>
                        <img src={cart_icon} alt="Shopping Cart Icon" />
                    </div>
                    <div className="nav-cart-count">{getTotalCartItems()}</div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;