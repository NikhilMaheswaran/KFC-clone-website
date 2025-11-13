import React, { useState } from "react"; // <-- Import useState
import OrderBar from "../components/OrderBar"; 
import "./Menu.css";

// --- Import all images ---
import CHKZINGER from "../images/CHKZINGER.jpg";
import ADDCHK99 from "../images/ADDCHK99.jpg";
import BIGSAVE from "../images/BIGSAVE.jpg";
import five from "../images/five.webp"; // Burger
import nine from "../images/nine.webp"; // Beverage
import three from "../images/three.webp"; // Box Meal
import one from "../images/one.webp";   // Golden Edition

// --- 1. DEFINE ALL MENU ITEMS ---
// We use the imported images
const allMenuItems = {
  "WEDNESDAY SPECIAL": [
    { name: 'Free Classic Zinger', text: 'Min. Order Value 499', img: CHKZINGER, price: 0 },
    { name: '2 pc Hot & Crispy @ Rs 99', text: 'Min. Order Value 499', img: ADDCHK99, price: 99 },
    { name: 'Upto Rs 100 off', text: 'Min. Order Value 499', img: BIGSAVE, price: 0 },
  ],
  "GOLD EDITION": [
    { name: 'Golden Zinger', text: 'A crispy golden burger.', img: one, price: 249 },
    { name: 'Golden Bucket', text: '10 pcs of golden fried chicken.', img: one, price: 799 },
  ],
  "BOX MEALS": [
    { name: 'All-in-One Box', text: '1 Zinger, 2 Hot Wings, 1 Drink', img: three, price: 299 },
    { name: 'Veg Zinger Box', text: '1 Veg Zinger, Fries, 1 Drink', img: three, price: 279 },
  ],
  "BURGERS": [
    { name: 'Classic Zinger', text: 'Our best-selling zinger.', img: five, price: 199 },
    { name: 'Veg Zinger', text: 'A crispy veg patty zinger.', img: five, price: 179 },
  ],
  "BEVERAGES": [
    { name: 'Pepsi (500ml)', text: 'Chilled Pepsi.', img: nine, price: 60 },
    { name: '7-Up (500ml)', text: 'Chilled 7-Up.', img: nine, price: 60 },
  ],
  // Add other categories here...
  "VARIETY BUCKETS": [],
  "CHICKEN BUCKETS": [],
  "SNACKS": [],
  "VALUE LUNCH SPECIALS": [],
  "RICE BOWLZ": [],
};

// Get the category names from the data
const menuCategories = Object.keys(allMenuItems);

// --- COMPONENT ---
const Menu = ({ onAddItem }) => {
  
  // --- 2. ADD STATE FOR SELECTED CATEGORY ---
  const [selectedCategory, setSelectedCategory] = useState("WEDNESDAY SPECIAL");

  const handleStartOrder = () => {
    onAddItem({ name: 'Start Order clicked', price: 0, img: CHKZINGER });
  };

  // --- 3. GET ITEMS TO DISPLAY ---
  // Get the items for the *currently selected* category
  const itemsToDisplay = allMenuItems[selectedCategory] || [];

  return (
    <div className="menu-page">
      <OrderBar onStartOrder={handleStartOrder} />

      <div className="container-fluid page-container">
        <div className="row">
          
          {/* --- SIDEBAR --- */}
          <nav className="col-lg-3">
            <div className="sidenavbar">
              <h3>KFC Menu</h3>
              
              {/* --- 4. MAKE SIDEBAR LINKS CLICKABLE --- */}
              {menuCategories.map((category) => (
                <div 
                  key={category} 
                  // Add 'active' class if category is selected
                  className={`sidenavbar-item ${selectedCategory === category ? 'active' : ''}`}
                  // On click, update the state
                  onClick={() => setSelectedCategory(category)}
                >
                  <a href="#">{category}</a>
                </div>
              ))}
            </div>
          </nav>

          {/* --- MENU CONTENT --- */}
          <main className="col-lg-9 menu-content">
            {/* --- 5. DYNAMICALLY RENDER CONTENT --- */}
            <h3>{selectedCategory}</h3>
            <div className="row">
              {itemsToDisplay.length > 0 ? (
                itemsToDisplay.map((item, index) => (
                  <div key={index} className="col-lg-4 col-md-6 mb-4 d-flex justify-content-center">
                    <div className="card" style={{ width: "18rem" }}>
                      <img src={item.img} className="card-img-top" alt={item.name} />
                      <div className="card-body">
                        <h5>{item.name}</h5>
                        <p className="card-text">{item.text}</p>
                        {/* Show price if it's not 0 */}
                        {item.price > 0 && (
                          <p className="card-price">₹{item.price}</p>
                        )}
                        <button 
                          className="action-btn"
                          // Pass the full item object to onAddItem
                          onClick={() => onAddItem(item)}
                        >
                          {item.price === 0 ? 'Apply Offer' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                // Show a message if category is empty
                <p>No items in this category yet. Stay tuned!</p>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Menu;