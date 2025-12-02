import React, { useState, useEffect } from 'react';
import './CheckoutForm.css';
import SquarePaymentForm from '../SquarePaymentForm/SquarePaymentForm';

const CheckoutForm = ({ isVisible, totalQuantity, totalBoxes, totalPrice }) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        addressLine1: '',
        country: '',
        postcode: '',
        phone: '',
        city: '',
        region: ''
    });
    const [shipping, setShipping] = useState("Calculating Shipping...");
    const [isCollection, setIsCollection] = useState(false);
    const [totalIncludingShipping, setTotalIncludingShipping] = useState(totalPrice);
    const [showPaymentForm, setShowPaymentForm] = useState(false);

    const calculateShipping = (postcode) => {
        const normalizedPostcode = postcode.replace(/\s+/g, '').toUpperCase();
        if (normalizedPostcode.startsWith("BT")) {
            return 85;
        } else if (/^([A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}|GIR0AA)$/i.test(normalizedPostcode)) {
            return 100;
        } else if (/^[AC-FHKNPRTV-Y]\d{2}/.test(normalizedPostcode)) {
            return 85;
        }
        return "Unavailable";
    };

    useEffect(() => {
        if (isCollection) {
            setShipping('£0');
        } else if (formData.postcode) {
            const shippingCost = calculateShipping(formData.postcode);
            setShipping(shippingCost === "Unavailable" ? shippingCost : `£${shippingCost}`);
        } else {
            setShipping("Calculating Shipping...");
        }
    }, [formData.postcode, isCollection]);

    useEffect(() => {
        if (typeof shipping === 'string' && shipping.startsWith('£')) {
            const shippingValue = parseFloat(shipping.substring(1));
            setTotalIncludingShipping(totalPrice + shippingValue);
        } else {
            setTotalIncludingShipping(totalPrice);
        }
    }, [totalPrice, shipping]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCollectionChange = (e) => {
        setIsCollection(e.target.checked);
    };

    const handlePaymentSuccess = (data) => {
        // Handle successful payment here, e.g., show a success message, redirect, etc.
        console.log('Payment Successful:', data);
    };

    const handlePaymentError = (error) => {
        // Handle payment error here, e.g., show an error message
        console.error('Payment Error:', error);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowPaymentForm(true); // Show the payment form on checkout
    };

    return (
        <div className={`form-container ${isVisible ? 'visible' : ''}`}>
            <div className="checkout-layout">
                <form className='form-checkout'>
                    <h2>Your Details</h2>
                    <input className='input-checkout' type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
                    <input className='input-checkout' type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
                    <input className='input-checkout' type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                    <input className='input-checkout' type="text" name="addressLine1" placeholder="Address Line 1" value={formData.addressLine1} onChange={handleChange} />
                    <input className='input-checkout' type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} />
                    <input className='input-checkout' type="text" name="postcode" placeholder="Postcode" value={formData.postcode} onChange={handleChange} />
                    <input className='input-checkout' type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
                    <input className='input-checkout' type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} />
                    <input className='input-checkout' type="text" name="region" placeholder="Region" value={formData.region} onChange={handleChange} />
                    <label>
                        <input type="checkbox" checked={isCollection} onChange={handleCollectionChange} />
                        Collect in store (No shipping cost)
                    </label>
                </form>

                <div className="summary-checkout">
                    <h3>Order Summary</h3>
                    <p>Quantity: {totalQuantity.toFixed(2)} m²</p>
                    <p>Total Boxes: {totalBoxes}</p>
                    <p>Total: £{totalPrice.toFixed(2)}</p>
                    <p>Shipping: {shipping}</p>
                    <p>Total (inc Shipping): £{totalIncludingShipping.toFixed(2)}</p>
                    <button className='butt-checkout' type="submit" onClick={handleSubmit}>Checkout</button>
                </div>
            </div>
            {showPaymentForm && <SquarePaymentForm
                onPaymentSuccess={handlePaymentSuccess}
                onPaymentError={handlePaymentError}
                amount={totalIncludingShipping}
                billingContact={formData} // Pass the billing information to SquarePaymentForm
            />}
        </div>
    );
};

export default CheckoutForm;
