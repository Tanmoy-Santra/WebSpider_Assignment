import React from "react";
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      
      <div className="footer-top">
        <div className="footer-grid">
          
          <div>
            <h4>About</h4>
            <ul>
              <li>Principal's Desk</li>
              <li>Prefects and Captains</li>
              <li>Synopsis on DC</li>
              <li>Alumni / ODA</li>
              <li>Campus</li>
              <li>Facilities</li>
              <li>Location</li>
            </ul>
          </div>

          
          <div>
            <h4>History</h4>
            <ul>
              <li>Evolution</li>
              <li>Founder of DC</li>
              <li>Presidents of the Board</li>
              <li>Original Donors</li>
              <li>Patrons of the College</li>
              <li>Principals at DC</li>
              <li>First Batch</li>
              <li>The College Coat of Arms</li>
              <li>Visits of Dignitaries</li>
            </ul>
          </div>

          
          <div>
            <h4>Admission</h4>
            <ul>
              <li>Admission Procedure</li>
              <li>E-Brochure</li>
              <li>Fee Structure</li>
              <li>Registration</li>
            </ul>
          </div>

          
          <div>
            <h4>Academics</h4>
            <ul>
              <li>Committee</li>
              <li>Mandatory Disclosure</li>
              <li>Transfer Certificate</li>
            </ul>
          </div>

         
          <div>
            <h4>Career & College Guidance</h4>
            <ul>
              <li>Career Guidance Activities</li>
              <li>ICS Career Login</li>
              <li>Placement Records</li>
              <li>Career Guidance Calendar</li>
            </ul>
          </div>
        </div>
      </div>

      
      <div className="footer-divider"></div>

      
      <div className="footer-bottom">
        <p>
          © 2025 Daly College Indore | Privacy Policy | Terms of Use | Sitemap
        </p>

        <div className="footer-socials">
          <FaFacebookF />
          <FaXTwitter />
          <FaInstagram />
          <FaYoutube />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
