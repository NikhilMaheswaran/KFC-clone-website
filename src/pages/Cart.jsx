import React from 'react';
import './Cart.css';

const Cart = ({ cart, setCart }) => {

  const handleRemoveItem = (idToRemove) => {
    const itemIndex = cart.findIndex(item => item.id === idToRemove);
    if (itemIndex > -1) {
      const newCart = [...cart];
      newCart.splice(itemIndex, 1);
      setCart(newCart);
    }
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
  const taxes = totalPrice * 0.18;
  const finalTotal = totalPrice + taxes;

  // --- PART 1: THE CHECKOUT FUNCTION ---
  // This function sends the data to your backend
  const handleCheckout = async () => {
    // 1. Prepare the order data
    const orderData = {
      items: cart, // The array of items
      totalAmount: finalTotal.toFixed(2), // The final total
    };

    try {
      // 2. Send the data to your backend
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (result.success) {
        // 3. If successful, show a message and clear the cart
        alert('Order placed successfully!');
        setCart([]); // Clear the cart in React
      } else {
        alert('Error placing order. Please try again.');
        console.error('Error from server:', result.message);
      }
    } catch (err) {
      alert('Failed to connect to the server. Please make sure it is running.');
      console.error('Connection error:', err);
    }
  };
  // --- END OF FUNCTION ---

  return (
    <div className="container page-container cart-page">
      <h2>Your Bucket</h2>
      {cart.length === 0 ? (
        <p>Your Bucket is empty.</p>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h5>{item.name}</h5>
                  <p>Price: ₹{item.price}</p>
                </div>
                <button 
                  className="cart-remove-btn"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h4>Order Summary</h4>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Taxes (18%)</span>
              <span>₹{taxes.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{finalTotal.toFixed(2)}</span>
            </div>
            
            {/* --- PART 2: ATTACH THE onClick TO THE BUTTON --- */}
            <button 
              className="action-btn checkout-btn"
              onClick={handleCheckout} // This was the missing part!
            >
              Proceed to Checkout
            </button>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;