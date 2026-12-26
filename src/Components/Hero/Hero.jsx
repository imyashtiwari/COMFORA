import React from 'react';
import './Hero.css';

import rightArrow from '../Assets/right-arrow.png';
import Hero_image from '../Assets/Hero_image.png';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>Luxury That Feels Like Home</h2>
        <div>
          <div className="hero-hand-icon"></div>
          <p>Furniture</p>
          
        </div>
        <p>That Defines</p>
        <p>Your Lifestyle.</p>
      </div>

      <div className="hero-latest-btn">
        <div>Elevate Your Living</div>
        <img src={rightArrow} alt="Right arrow" />
      </div>

      <div className="hero-right">
        <img src={Hero_image} alt="Flora seasonal collection" />
      </div>
    </div>
  );
};

export default Hero;
