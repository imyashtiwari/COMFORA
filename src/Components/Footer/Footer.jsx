import React from "react";
import "./Footer.css";
import footerLogo from "../Assets/logo.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={footerLogo} alt="Flora logo" />
              <span>COMFORA</span>
            </div>
            <p>Premium furniture designed to make your home feel special.</p>
          </div>

          <div className="footer-links">
            
            <div className="footer-col">
              <h4>COMFORA</h4>
              <ul>
                <li>
                  <a href="#about">Our Story</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Care</h4>
              <ul>
                <li>
                  <a href="#shipping">Shipping &amp; Returns</a>
                </li>
                <li>
                  <a href="#terms">Terms</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} COMFORA. All rights reserved. ✦</p>
          <div className="footer-socials">
            <a href="#instagram" aria-label="Instagram">
              Instagram
            </a>
            <a href="#pinterest" aria-label="Pinterest">
              Pinterest
            </a>
            <a href="#youtube" aria-label="YouTube">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
