import React from 'react';
import './OrderBar.css';

// This is a new reusable component
const OrderBar = ({ onStartOrder }) => {
  return (
    <div className="order-bar-container">
      <div className="container order-bar-content">
        <h4>LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h4>
        {/* Use the new action-btn class and trigger the function */}
        <button className="action-btn" onClick={onStartOrder}>
          Start Order
        </button>
      </div>
    </div>
  );
};

export default OrderBar;