import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { GoArrowUpRight } from "react-icons/go";
import "./CampusInfrastructure.css";
import image1 from "../../assets/image1.png"
import image2 from "../../assets/image2.png"
import image3 from "../../assets/image3.png"
import image4 from "../../assets/image4.png"
const slides = [
  {
    title: "Hospital",
    image: image1,
    desc: "The menu is planned with care to ensure nutritious and balanced food.",
  },
  {
    title: "Mess for Students",
    image: image2,
    desc: "The menu is planned with care to ensure nutritious and balanced food.",
  },
  {
    title: "Sports Facilities",
    image:image3,
    desc: "The menu is planned with care to ensure nutritious and balanced food.",
  },
  {
    title: "Laboratories",
    image:image4,
    desc: "The menu is planned with care to ensure nutritious and balanced food.",
  },
  {
    title: "Craft Technology Design Center",
    image: image1,
    desc: "The menu is planned with care to ensure nutritious and balanced food.",
  },
];

const CampusInfrastructure = () => {
  const [activeIndex, setActiveIndex] = useState(
    Math.floor(slides.length / 2)
  );

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <section className="campus-section">
      <div className="campus-container">
      
        <div className="campus-header">
          <div>
            <h2>Our Campus & Infrastructure</h2>
            <p>
              Explore our state-of-the-art academic, residential, and sports
              facilities.
            </p>
          </div>

          <div className="nav-buttons">
            <button onClick={prev}>
              ←
            </button>
            <button onClick={next}>
              →
            </button>
          </div>
        </div>

        
        <div className="slider-row">
          {slides.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={index}
                className={`slide ${isActive ? "active" : "inactive"}`}
                onClick={() => setActiveIndex(index)}
              >
                <img src={item.image} alt={item.title} />

                {isActive ? (
                  <div className="active-overlay">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <GoArrowUpRight />
                  </div>
                ) : (
                  <>
                    <div className="dark-overlay" />
                    <div className="vertical-title">
                      <span>{item.title}</span>
                    </div>
                    <GoArrowUpRight className="small-arrow" />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CampusInfrastructure;
