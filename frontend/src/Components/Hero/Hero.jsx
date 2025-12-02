import React from 'react'
import './Hero.css'
import Hero_image from '../Assets/herodark.jpg'
import sofa from '../Assets/sofa.jpg'
import percentage from '../Assets/0-percent.png'
import floor from '../Assets/floor.png'
import tiles from '../Assets/tiles.png'
import checkmark from '../Assets/checkmark.png'
import { Link } from 'react-router-dom'

const Hero = () => {
  
  return (
    <div>
      <Link className='hero-sale-link' to='/sale'>
      <div className='hero' style={{
        backgroundImage: `url(${Hero_image})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
            <div className="hero-left">
              <h1>MAY <span className="c-red">SALE</span> <br/> NOW ON</h1>
              <p>Huge Discounts across all ranges!</p>
              <p>While Stocks Last</p>
              <button>ON SALE</button>
            </div>
            <div className="hero-right">
              <img className="hero-feature-img" src={sofa} alt="Living room Sofa feature" />
            </div>
        </div>
      </Link>
      <div className="lower-hero">
        <div className="features">
          <li>
            <img src={percentage} alt="" />
            <h2>Finance Available</h2>
          </li>
          <li>
            <img src={floor} alt="" />
            <h2>Over 300 floors in stock</h2>
          </li>
          <li>
            <img src={tiles} alt="" />
            <h2>Over 700 tiles in stock</h2>
          </li>
          <li>
            <img src={checkmark} alt="" />
            <h2>Quote match gaurantee</h2>
          </li>
        </div>
      </div>
    </div>
  )
}

export default Hero