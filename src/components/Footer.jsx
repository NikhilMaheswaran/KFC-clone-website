import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    // Added margin-top to separate from content
    <footer className="footer-container">
      <div className="container"> {/* Use Bootstrap container */}
        <div className="row"> {/* Use Bootstrap row */}
          
          {/* Use Bootstrap columns for responsiveness */}
          <div className="col-md-4 footer-col">
            <h5>KFC India</h5>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">KFC Care</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          <div className="col-md-4 footer-col">
            <h5>Legal</h5>
            <ul>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="col-md-4 footer-col">
            <h5>Connect</h5>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Find a KFC</a></li>
            </ul>
          </div>
        </div>
        <div className="copyr">
          <p>
            Copyright © KFC Corporation 2025 All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;