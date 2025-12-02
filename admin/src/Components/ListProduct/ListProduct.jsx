import React, { useEffect, useState } from 'react'
import './ListProduct.css'
import xlogo from '../../assets/x-solid.svg'
import { Link } from 'react-router-dom';

const ListProduct = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchInfo = async () => {
    const response = await fetch('http://localhost:4000/allproducts');
    const data = await response.json();
    setAllProducts(data);
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.size.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.old_price.toString().includes(searchTerm) ||
    product.new_price.toString().includes(searchTerm)
  );

  const remove_product = async (id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method: 'POST',
      headers: {
        Accept:'application/json',
        'Content-Type':'application/json'
      },
      body:JSON.stringify({id:id})
    })
    await fetchInfo();
  }

  return (
    <div className='list-product'>
      <h2>All Products</h2>
      <div className="controls">
        <input
          type="text"
          placeholder="Search by product name..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
        <Link to="/addproduct" className="add-product-btn">Add Product</Link>
      </div>
      <div className="listProduct-formatMain">
        <p>PRODUCTS</p>
        <p>TITLE</p>
        <p>RRP PRICE</p>
        <p>SALE PRICE</p>
        <p>CATEGORY</p>
        <p>SUB CATEGORY</p>
        <p>BOX SIZE</p>
        <p>FINISH</p>
        <p>REMOVE</p>
      </div>
      <div className="listproduct-allproducts">
        <hr />
        {filteredProducts.map((product, index) => (
          <div key={index} className="listProduct-formatMain listProduct-format">
            <img src={product.image} alt="" className="listProduct-img" />
            <p>{product.name} {product.size}</p>
            <p>£{product.old_price}</p>
            <p>£{product.new_price}</p>
            <p>{product.category}</p>
            <p>{product.sub_category}</p>
            <p>{product.box_size}</p>
            <p>{product.finish}</p>
            <img onClick={()=>{remove_product(product.id)}} src={xlogo} alt="" className='listProduct-delete'/>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListProduct;