import React, { useContext } from 'react'
import {ShopContext} from '../Context/ShopContext'
import Breadcrumb from '../Components/Breadcrumbs/Breadcrumb';
import { useParams } from 'react-router-dom';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';

const Product = () => {
  const {all_product} = useContext(ShopContext);
  const {productId} = useParams();
  const product = all_product.find((e) => e.id === Number(productId));
  if (!product) {
    return <div>Loading...</div>; // Or some other loading indicator
  }
  return (
    <div>
      <Breadcrumb product={product}/>
      <ProductDisplay product={product}/>
      <RelatedProducts product={product}/>
    </div>
  )
}

export default Product