import React from "react";
import englishMan from "../../assets/emglishman.png";
import tajmahal from "../../assets/tajmahal.png";
import "./About.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-grid">

        
        <div className="about-panel light">
          <div className="about-card">
            <img src={tajmahal} alt="Daly College" />

            <h2>About Daly College</h2>

            <p>
              The new building was inaugurated on November 14, 1885 by the
              Viceroy, Lord Dufferin. By 1891 the Holkars of Indore and the
              Scindias of Gwalior donated the two student houses.
            </p>

            <p>
              In 1905 Sir Henry's son, Sir Hugh Daly, was appointed Agent
              at Indore. He took great interest in Daly College which
              flourished as a Chiefs College.
            </p>
          </div>
        </div>

        
        <div className="about-panel center">
          <div className="about-stats">
            <p className="small">Founded in</p>
            <h1>1870</h1>

            <span className="divider" />

            <p className="label">Campus Size</p>
            <h2>119 Acres</h2>

            <span className="divider" />

            <p className="label">Student Strength</p>
            <h2>2,000+</h2>

            <span className="divider" />

            <p className="small uppercase">Student–Teacher Ratio</p>
            <h2>30 : 1</h2>
          </div>
        </div>

        
        <div className="about-panel light">
          <div className="about-card">
            <img src={englishMan} alt="Founder" />

            <h2>The Founder</h2>

            <p>
              Sir Henry Dermot Daly was born at Kirkee, near Poona, on
              25th October 1823. His father served in British Indian
              forces from 1821.
            </p>

            <p>
              Sir Daly was a keen student of history and administration.
              In 1870, he took up the appointment of Agent to the Governor
              General which he held until leaving India.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
