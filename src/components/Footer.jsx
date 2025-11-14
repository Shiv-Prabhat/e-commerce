import React from 'react';
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";

function Footer() {
  return (
    <footer className="py-5 bg-white text-dark border-top" style={{marginTop:"10px"}}>
      <div className="container">
        <div className="row gy-4">
          {/* Column 1 - Quick Links */}
          <div className="col-6 col-md-3">
            <h5>Quick Links</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">Home</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">Shop</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">About Us</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 2 - Customer Support */}
          <div className="col-6 col-md-3">
            <h5>Customer Support</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">FAQs</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">Shipping Policy</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">Return Policy</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Newsletter */}
          <div className="col-12 col-md-6">
            <h5>Subscribe to our Newsletter</h5>
            <p>Get updates on new arrivals, discounts, and exclusive offers!</p>
            <form className="d-flex flex-column flex-sm-row gap-2">
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
              />
              <button className="btn btn-primary" type="button">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Social Media and Copyright */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center border-top pt-4 mt-4">
          <p className="mb-2 mb-sm-0 text-secondary">© 2025 MyShop, Inc. All rights reserved.</p>

          <div className="d-flex gap-3">
            <a href="#" className="text-secondary fs-4"><SiGmail /></a>
            <a href="#" className="text-secondary fs-4"><FaInstagram /></a>
            <a href="#" className="text-secondary fs-4"><FaFacebook /></a>
            <a href="#" className="text-secondary fs-4"><FaSquareXTwitter /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
