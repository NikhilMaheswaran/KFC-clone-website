import React from "react";
import "./Home.css";
import OrderBar from "../components/OrderBar";
// --- 1. Import useNavigate and Link ---
import { useNavigate, Link } from "react-router-dom";

// Import images
import screenshot from "../images/screenshot.png";
import one from "../images/one.webp";
import two from "../images/two.webp";
import twelve from "../images/twelve.webp";
import three from "../images/three.webp";
import six from "../images/six.webp";
import seven from "../images/seven.webp";
import nine from "../images/nine.webp";
import leven from "../images/leven.png";
import four from "../images/four.webp";
import five from "../images/five.webp";
import eight from "../images/eight.webp";

const Home = () => {
  // --- 2. Initialize useNavigate ---
  const navigate = useNavigate();

  // --- 3. Update the handleStartOrder function ---
  const handleStartOrder = () => {
    navigate("/menu"); // This will navigate to the /menu page
  };

  return (
    <div className="home-page">
      {/* This button will now navigate to /menu */}
      <OrderBar onStartOrder={handleStartOrder} />

      <div className="hero-image-container">
        <img src={screenshot} alt="KFC Offer" className="img-fluid" />
      </div>

      <div className="container page-container">
        <h2>BROWSE MENU CATEGORIES</h2>
        <div className="maingrid">
          <div className="row mb-4">
            {/* Main large card */}
            <div className="col-lg-6 mb-4">
              {/* --- 4. Wrap card in Link --- */}
              <Link to="/menu" className="category-link">
                <div className="card h-100">
                  <img src={one} className="card-img-top" alt="Golden Edition" />
                  <div className="card-body">
                    <h5 className="card-title">GOLDEN EDITION</h5>
                  </div>
                </div>
              </Link>
            </div>

            {/* 4-pack of smaller cards */}
            <div className="col-lg-6">
              <div className="row">
                <div className="col-6 mb-4">
                  {/* --- 4. Wrap card in Link --- */}
                  <Link to="/menu" className="category-link">
                    <div className="card h-100">
                      <img src={three} className="card-img-top" alt="Box Meals" />
                      <div className="card-body">
                        <h5 className="card-title">BOX MEALS</h5>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="col-6 mb-4">
                  {/* --- 4. Wrap card in Link --- */}
                  <Link to="/menu" className="category-link">
                    <div className="card h-100">
                      <img src={two} className="card-img-top" alt="Variety Buckets" />
                      <div className="card-body">
                        <h5 className="card-title">VARIETY BUCKETS</h5>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="col-6 mb-4">
                  {/* --- 4. Wrap card in Link --- */}
                  <Link to="/menu" className="category-link">
                    <div className="card h-100">
                      <img src={four} className="card-img-top" alt="Chicken Buckets" />
                      <div className="card-body">
                        <h5 className="card-title">CHICKEN BUCKETS</h5>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="col-6 mb-4">
                  {/* --- 4. Wrap card in Link --- */}
                  <Link to="/menu" className="category-link">
                    <div className="card h-100">
                      <img src={five} className="card-img-top" alt="Burgers" />
                      <div className="card-body">
                        <h5 className="card-title">BURGERS</h5>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Second row of items */}
          <div className="row mb-4">
            <div className="col-lg-3 col-md-6 mb-4">
              <Link to="/menu" className="category-link">
                <div className="card h-100">
                  <img src={six} className="card-img-top" alt="Snacks" />
                  <div className="card-body">
                    <h5 className="card-title">SNACKS</h5>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <Link to="/menu" className="category-link">
                <div className="card h-100">
                  <img src={seven} className="card-img-top" alt="Value Lunch" />
                  <div className="card-body">
                    <h5 className="card-title">VALUE LUNCH SPECIAL</h5>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <Link to="/menu" className="category-link">
                <div className="card h-100">
                  <img src={eight} className="card-img-top" alt="Rice Bowlz" />
                  <div className="card-body">
                    <h5 className="card-title">RICE BOWLZ</h5>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <Link to="/menu" className="category-link">
                <div className="card h-100">
                  <img src={nine} className="card-img-top" alt="Beverages" />
                  <div className="card-body">
                    <h5 className="card-title">BEVERAGES AND DESERTS</h5>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Third row */}
          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4">
              <Link to="/menu" className="category-link">
                <div className="card h-100">
                  <img src={twelve} className="card-img-top" alt="Veg" />
                  <div className="card-body">
                    <h5 className="card-title">VEG</h5>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <Link to="/menu" className="category-link">
                <div className="card h-100">
                  <img src={three} className="card-img-top" alt="Non Veg" />
                  <div className="card-body">
                    <h5 className="card-title">NON VEG</h5>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-lg-6 mb-4">
              <Link to="/menu" className="category-link">
                <img src={leven} alt="Offer" className="img-fluid h-100" style={{ objectFit: 'cover', borderRadius: '8px' }} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;