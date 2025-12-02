import React, { useState, useEffect } from 'react';
import './RelatedProducts.css';
import Item from '../Item/Item';

const RelatedProducts = ({ productId }) => {
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    if (productId) { // Ensure productId is not undefined or null
      fetch(`http://localhost:4000/relatedproducts/${productId}`)
        .then(response => response.json())
        .then(data => {
          if (data.success && data.products) {
            setRelatedProducts(data.products);
          } else {
            console.error('Failed to fetch related products:', data.message);
            setRelatedProducts([]); // Reset the related products if fetch fails
          }
        })
        .catch(error => {
          console.error('Error fetching related products:', error);
          setRelatedProducts([]); // Handle errors such as network issues
        });
    }
  }, [productId]); // Dependency array includes productId to refetch when it changes

  return (
    <div className='RelatedProducts'>
      <h1>Related Products</h1>
      <hr />
      <div className="RelatedProducts-item">
        {relatedProducts.map((item, i) => {
          return <Item key={i} id={item.id} name={item.name} image={item.images[0]} new_price={item.new_price} old_price={item.old_price} />
        })}
      </div>
    </div>
  );
}

export default RelatedProducts;