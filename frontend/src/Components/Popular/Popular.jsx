import React from 'react'
import './Popular.css'
import Item from '../Item/Item'
import { useState } from 'react'
import { useEffect } from 'react'

const Popular = () => {

  const [popularProducts,setPopularProducts] = useState([]);
  useEffect(()=>{
    fetch('http://localhost:4000/popularproducts')
    .then((response)=>response.json())
    .then((data)=>{
      console.log("Popular products data:", data); // For debugging
      setPopularProducts(data);
    });
  },[])
  return (
    <div className='popular'>
        <h1>Popular</h1>
        <div className="popular-item">
            {popularProducts.map((item,i)=>{
                return <Item key={i} id={item.id} name={item.name} size={item.size} image={item.images[0]} new_price={item.new_price} old_price={item.old_price}/>
            })}
        </div>
    </div>
  )
}

export default Popular