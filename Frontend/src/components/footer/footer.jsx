import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";
import { assets } from "../../assets/frontend_assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="logo" className="footer-logo" />
          <p>Fresh meals, made with care, delivered to your door in minutes</p>
        </div>

        <div className="footer-content-center">
          <h2>Get Help</h2>
          <ul>
            <li><Link to="/menu">How to Order?</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>

          <div className="footer-call-us">
            <h2>Call Us</h2>
            <p className="footer-call-description">
              Our helpline is available for customers in the Nala and Banepa areas.
            </p>
          </div>
        </div>

        <div className="footer-content-right" id="footer-contact">
          <h2>Contact Us</h2>
          <ul>
            <li>Phone: +977 9762886552</li>
            <li>
              Email:{" "}
              <a href="mailto:sushanshrestha.7123@gmail.com">
                sushanshrestha.7123@gmail.com
              </a>
            </li>
            <li>Address: Banepa-4, Kavre, Nepal</li>
          </ul>
          <p className="footer-business-hours">
            Sunday - Saturday, 9 AM - 10 PM
          </p>
        </div>
      </div>

      <hr />
      <p className="footer-copyright">
        © 2026 Ugrachandi Food Delivery. All rights reserved.
      </p></div>
  );
};

export default Footer;
