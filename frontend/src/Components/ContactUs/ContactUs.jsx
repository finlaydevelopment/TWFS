import React from 'react';
import './ContactUs.css';
import showroom from '../Assets/showroombangor.jpg'
import { Link } from 'react-router-dom';

// Opening times by index, where 1 is Monday and 0 is Sunday
const openingTimes = [
  { day: 'Sunday', start: 13, end: 17 },
  { day: 'Monday', start: 9, end: 18 },
  { day: 'Tuesday', start: 9, end: 18 },
  { day: 'Wednesday', start: 9, end: 18 },
  { day: 'Thursday', start: 9, end: 20 },
  { day: 'Friday', start: 9, end: 18 },
  { day: 'Saturday', start: 10, end: 18 },
];

// Function to check if the store is currently open
const isOpenNow = (start, end) => {
  const now = new Date(); // Use the actual local time in Northern Ireland
  const hour = now.getHours();
  const minute = now.getMinutes();
  const currentTime = hour + minute / 60;
  return currentTime >= start && currentTime < end;
};

const ContactUs = () => {
  const now = new Date();
  const todayIndex = now.getDay();
  const { start, end } = openingTimes[todayIndex];
  const openStatus = isOpenNow(start, end) ? 'Open Now' : 'Currently Closed';

  return(
    <div className='contact-us'>
      <h1>Contact Us</h1>
      <div className="contact-content">
        <div className='left-content'>
          <p>If you have any questions or need assistance, please contact us using the form on the right or reach out directly.</p>
          <p>We have a large show room in Bangor Northern Ireland right beside the local fire-station; with private parking. Including a second showroom in Ballymena Northern Ireland on Queens St with Parking Available.</p>
          <p>A huge collection of ceramic tiles, porcelain tiles and natural stone tiles ; as well as laminate and real wood flooring.</p>
          <p>Open 7 days a week so call down to our showrooms anytime!! Tiles Bangor & Ballymena, Laminate Bangor & Ballymena, Floor Tiles Bangor & Ballymena Northern Ireland</p>
          <div className='contact-info'>
            <p>Phone: 02891225400</p>
            <p>Email: <a href="mailto:sales@tileswoodfloorni.com">sales@tileswoodfloorni.com</a></p>
          </div>
        </div>
        
        <div className='right-content'>
          <form className='contact-form'>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
            
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
            
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required></textarea>
            
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
      
      <div className='opening-times'>
        <div className="left-opening">
          <h2>Our Opening Times</h2>
          {openingTimes.map((time, index) => (
            <p key={index}>
              {time.day}: {time.start.toString().padStart(2, '0')}:00 - {time.end.toString().padStart(2, '0')}:00 
              {index === todayIndex && <span className='status'>{openStatus}</span>}
            </p>
          ))}
          <div className="learn-more">
            <p><span>Want to know more?</span><br/> Here you can hear more from us.</p>
            <Link to="/about">
              <button className="learn-more-button">About Us</button>
            </Link>
          </div>
        </div>
        <div className='shop-image'>
        <img src={showroom} alt="Our Shop" />
        </div>
      </div>
    </div>
  )
}

export default ContactUs;