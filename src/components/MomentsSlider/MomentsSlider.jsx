import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./MomentsSlider.css";

import image1 from "../../assets/image1.png"
import image2 from "../../assets/image2.png"
import image3 from "../../assets/image3.png"
import image4 from "../../assets/image4.png"
const slides = [
  {
    
    image: image1,
   
  },
  {  
    image: image2,
    
  },
  {    
    image:image3,    
  },
  {    
    image:image4,
    
  },
  {    
    image: image1,    
  },
];

const MomentsSlider = () => {
  const [index, setIndex] = useState(2);

  const prev = () =>
    setIndex(index === 0 ? slides.length - 1 : index - 1);

  const next = () =>
    setIndex(index === slides.length - 1 ? 0 : index + 1);

  return (
    <section className="moments">
      <h2>Moments @ Daly</h2>
      <p>Explore events, achievements, and everyday moments that define us.</p>

      
      <div className="tabs">
        <button className="active">Photo Gallery</button>
        <button>Video Gallery</button>
        <button>Print Media</button>
      </div>

      
      <div className="slider">
        <button className="arrow left" onClick={prev}>
          <FaArrowLeft />
        </button>

        <div className="track">
          {slides.map((slide, i) => {
            const offset = i - index;
            return (
              <div
                key={i}
                className="slide"
                style={{
                  transform: `translateX(${offset * 320}px) scale(${
                    i === index ? 1 : 0.9
                  })`,
                  opacity: i === index ? 1 : 0.5,
                  zIndex: i === index ? 2 : 1,
                }}
              >
                <img src={slide.image} alt="" />
                {slide.title && <span>{slide.title}</span>}
              </div>
            );
          })}
        </div>

        <button className="arrow right" onClick={next}>
          <FaArrowRight />
        </button>
      </div>

      <button className="cta">Explore Image Gallery</button>
    </section>
  );
};

export default MomentsSlider;
