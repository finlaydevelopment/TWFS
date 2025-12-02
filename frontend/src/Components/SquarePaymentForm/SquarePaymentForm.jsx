import React, { useEffect, useState } from 'react';
import './SquarePaymentForm.css';

const SquarePaymentForm = ({ onPaymentSuccess, onPaymentError, amount, billingContact }) => {
    const [card, setCard] = useState(null);
    const [payments, setPayments] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const script = document.createElement('script');
        script.src = "https://sandbox.web.squarecdn.com/v1/square.js";
        script.async = true;
        script.onload = async () => {
            if (window.Square) {
                const payments = window.Square.payments(process.env.REACT_APP_SQUARE_APPLICATION_ID, process.env.REACT_APP_SQUARE_LOCATION_ID);
                setPayments(payments);
                try {
                    const card = await payments.card();
                    await card.attach('#card-container');
                    setCard(card);
                } catch (error) {
                    setError('Failed to initialize payment form');
                    onPaymentError(error.message);
                }
            } else {
                setError('Square.js did not load properly');
                onPaymentError('Square.js did not load properly');
            }
        };
        script.onerror = () => {
            setError('Failed to load the Square Web Payments SDK script.');
            onPaymentError('Failed to load the Square Web Payments SDK script.');
        };
        document.body.appendChild(script);
        return () => document.body.removeChild(script);
    }, [onPaymentError]);

    const verifyBuyer = async (payments, token) => {
        const verificationDetails = {
            billingContact: {
                addressLines: [billingContact.addressLine1],
                familyName: billingContact.lastName,
                givenName: billingContact.firstName,
                email: billingContact.email,
                country: billingContact.country,
                phone: billingContact.phone,
                region: billingContact.region,
                city: billingContact.city,
            },
            intent: 'CHARGE', // Use 'CHARGE' for making a payment
        };

        const verificationResults = await payments.verifyBuyer(token, verificationDetails);
        return verificationResults.token;
    };

    const handlePayment = async (event) => {
        event.preventDefault();
        setLoading(true);

        if (!card) {
            setLoading(false);
            setError('Payment card not initialized');
            onPaymentError('Payment card not initialized');
            return;
        }

        try {
            const result = await card.tokenize();
            if (result.status === 'OK') {
                const nonce = result.token;
                const verificationToken = await verifyBuyer(payments, nonce);

                const payload = {
                    sourceId: nonce,
                    amount: Math.round(amount * 100), // Amount in the smallest currency unit
                    verificationToken,
                    idempotencyKey: `idemp-${Date.now()}`,
                    locationId: process.env.REACT_APP_SQUARE_LOCATION_ID // Include locationId in the payload
                };

                const response = await fetch('http://localhost:4000/processPayment', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'auth-token': localStorage.getItem('auth-token')
                    },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();
                setLoading(false);

                if (data.success) {
                    onPaymentSuccess(data);
                } else {
                    throw new Error(`Payment failed: ${data.message}`);
                }
            } else {
                throw new Error('Tokenization failed: ' + result.errors.map(e => e.detail).join(', '));
            }
        } catch (error) {
            setLoading(false);
            setError(error.message);
            onPaymentError(error.message);
        }
    };

    return (
        <form id="payment-form" onSubmit={handlePayment}>
            {error && <p className="error">{error}</p>}
            <div id="card-container"></div>
            <button className='squareButton' type="submit" disabled={loading || !card}>
                {loading ? 'Processing...' : 'Pay'}
            </button>
        </form>
    );
};

export default SquarePaymentForm;
