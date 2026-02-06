import React from "react";
import one_company from "../../assets/one_company.png";
import two_company from "../../assets/two_company.png";
import three_company from "../../assets/three_company.png";
import four_company from "../../assets/four_company.png";
import five_company from "../../assets/five_company.png";
import six_company from "../../assets/six_company.png";
import seven_company from "../../assets/seven_company.png";
import "./Affiliations.css";

const logos = [
  one_company,
  two_company,
  three_company,
  four_company,
  five_company,
  six_company,
  seven_company,
  one_company,
  two_company,
  three_company,
  four_company,
  five_company,
  six_company,
  seven_company,
];

const Affiliations = () => {
  return (
    <section className="affiliations">
      <h3>Affiliations</h3>

      
      <div className="marquee mobile">
        <div className="track mobile-track">
          {logos.map((logo, index) => (
            <img src={logo} alt="logo" key={index} />
          ))}
        </div>
      </div>

      
      <div className="marquee desktop">
        <div className="track desktop-track">
          {logos.map((logo, index) => (
            <img src={logo} alt="logo" key={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Affiliations;
