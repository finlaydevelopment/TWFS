import React, { useEffect, useState } from 'react';
import Item from '../Item/Item';
import './NewSale.css';
import TileMan from '../Assets/tileman.png';

const NewSale = () => {
  const [onsale, setOnSale] = useState([]);
  const [countdown, setCountdown] = useState({ days: '', hours: '', minutes: '', seconds: '' });
  const saleProductIds = [1, 2]; // Replace with the IDs of the products you want to include in the sale

  useEffect(() => {
      fetch('http://localhost:4000/saleitems')
          .then((response) => response.json())
          .then((data) => setOnSale(data));

      const targetDate = new Date('May 31, 2024 23:59:59').getTime();
      const updateTimer = () => {
          const now = new Date().getTime();
          const timeleft = targetDate - now;
          const days = Math.floor(timeleft / (1000 * 60 * 60 * 24));
          const hours = Math.floor((timeleft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((timeleft % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((timeleft % (1000 * 60)) / 1000);

          setCountdown({ days, hours, minutes, seconds });
      };
      updateTimer();
      const interval = setInterval(updateTimer, 1000);

      return () => clearInterval(interval);
  }, []);

  const filteredOnSale = onsale.filter(item => saleProductIds.includes(item.id));

  return (
      <div className='new-sales'>
          <div className="sale-header">
              <img src={TileMan} alt="Tile Man Promoting Sale" className="sale-image"/>
              <div className="sale-info">
                  <h1>MAY SALE</h1>
                  <p className="sale-tagline">Don't miss out on spectacular savings!</p>
                  <div className="countdown">
                      <div className="timer-box">{countdown.days}</div> :
                      <div className="timer-box">{countdown.hours}</div> :
                      <div className="timer-box">{countdown.minutes}</div> :
                      <div className="timer-box">{countdown.seconds}</div>
                  </div>
              </div>
          </div>
          <div className="new-item">
              {filteredOnSale.map((item, i) => (
                  <Item key={i} id={item.id} name={item.name} size={item.size} image={item.image} new_price={item.new_price} old_price={item.old_price} />
              ))}
          </div>
      </div>
  );
};

export default NewSale;
