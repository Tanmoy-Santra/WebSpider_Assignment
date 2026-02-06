import React from "react";
import { TfiArrowTopRight } from "react-icons/tfi";

import newsletter from "../../assets/newsletter.png";
import brochure from "../../assets/brochure.png";
import magazine from "../../assets/magazine.png";
import "./Publications.css";

const Card = ({ image, text }) => {
  return (
    <div className="pub-card">
      
      <img src={image} alt={text} className="pub-image" height={400}/>
      
      <div className="overlay-dark"></div>
      
      <div className="overlay-red"></div>
      
      <div className="overlay-icon">
        <TfiArrowTopRight />

      </div>
      
      <div className="pub-text">
        <h3>{text}</h3>
      </div>
    </div>
  );
};

const Publications = () => {
  return (
    <section className="publications">
      <div className="publications-bg"></div>

      <div className="publications-content">
      
        <div className="pub-heading">
          <h1>Read. Discover. Connect.</h1>
          <p>Experience Daly College Through Our Publications.</p>
        </div>

        
        <div className="pub-grid">
          <Card image={newsletter} text="" />
          <Card image={brochure} text="" />
          <Card image={magazine} text="" />
        </div>
      </div>
    </section>
  );
};

export default Publications;
