import React, { useState, useContext, useRef, useEffect } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';
import { Link } from 'react-router-dom';
import CheckoutForm from '../CheckoutForm/CheckoutForm';  // Assuming CheckoutForm is in the same directory

const CartItems = () => {
    const { all_product, cartItems, removeFromCart } = useContext(ShopContext);
    const [showCheckout, setShowCheckout] = useState(false);
    const checkoutRef = useRef(null);

    let totalPrice = 0;
    let totalSquareMeters = 0;
    let totalBoxes = 0;

    Object.keys(cartItems).forEach(itemId => {
        const item = all_product.find(product => product.id.toString() === itemId);
        if (item) {
            const cartItem = cartItems[itemId];
            totalPrice += item.new_price * cartItem.totalArea;
            totalSquareMeters += parseFloat(cartItem.totalArea || 0);
            totalBoxes += cartItem.totalBoxes;
        }
    });

    const handleCheckout = () => {
        setShowCheckout(true);
    };

    useEffect(() => {
        if (showCheckout) {
            setTimeout(() => {
                checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
            }, 300);  // Delay for the fade-in effect to kick in
        }
    }, [showCheckout]);

    return (
        <div className='cartItems'>
            <div className="formatMain">
                <p>Products</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total Boxes</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />
            {Object.keys(cartItems).map((itemId) => {
                const item = all_product.find((product) => product.id.toString() === itemId);
                const cartItem = cartItems[itemId];
                console.log(item); // Log the found product

                if (item && cartItem.count > 0) {
                    return (
                        <div key={itemId} className="format">
                            <Link to={`/product/${item.id}`} target="_blank" rel="noopener noreferrer">
                                <img src={item.images[0]} alt={item.name} className='cartIcon-productIcon' />
                            </Link>
                            <p>{item.name} {item.size}</p>
                            <p>£{item.new_price}m²</p>
                            <p>{cartItem.totalArea}m²</p>
                            <p>{cartItem.totalBoxes}</p>
                            <p>£{(item.new_price * cartItem.totalArea).toFixed(2)}</p>
                            <img src={remove_icon} onClick={() => removeFromCart(item.id)} alt="Remove Item" className="remove-icon" />
                        </div>
                    );
                }

                return null;
            })}
            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h2>Total: £{totalPrice.toFixed(2)}</h2>
                    <h2>Total m²: {totalSquareMeters.toFixed(2)}m²</h2>
                    <h2>Total Boxes: {totalBoxes}</h2>
                </div>
                <div className="checkout-button-container">
                    <button onClick={() => setShowCheckout(true)}>Continue to Checkout</button>
                </div>
            </div>
            {showCheckout && (
                <div ref={checkoutRef} className={`form-container ${showCheckout ? 'visible' : ''}`}>
                    <CheckoutForm
                        isVisible={showCheckout}
                        totalQuantity={totalSquareMeters} // Assuming totalQuantity refers to totalSquareMeters
                        totalBoxes={totalBoxes}
                        totalPrice={totalPrice}
                    />
                </div>
            )}
        </div>
    )
}

export default CartItems;