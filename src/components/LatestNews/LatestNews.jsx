
import React, { useRef } from "react";
import "./LatestNews.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { TfiArrowTopRight } from "react-icons/tfi";
import news1 from "../../assets/news1.png"; 
import news2 from "../../assets/news2.png"; 
import news3 from "../../assets/news3.png"; 

const newsData = [
  {
    image: news1,
    title: "Aryaman Tekriwal to Cornell for Material Science!",
    desc: "Daly College proudly announces that Aryaman Tekriwal has secured a coveted place at the prestigious Cornell University.",
    date: "25 JAN 2025",
    type: "poster"
  },
  {
    image: news2,
    title: "Podium Perfect! Aarvi Secures the Gold!",
    desc: "Aarvi Jain has struck gold and brought home a trophy at the Inter-School Junior Olympics 2025.",
    date: "25 JAN 2025",
    type: "image"
  },
  {
    image: news3,
    title: "Big Achievement for DC Students",
    desc: "Students of Daly College continue to excel at national and international platforms.",
    date: "24 JAN 2025",
    type: "poster"
  }
];

const LatestNews = () => {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current.scrollBy({
      left: dir === "left" ? -420 : 420,
      behavior: "smooth"
    });
  };

  return (
    <section className="latest-news">
      
      <div className="news-header">
        <div>
          <h2>Latest News</h2>
          <p>Discover the latest stories, achievements, and happenings from Daly College.</p>
        </div>

        <div className="news-nav">
          <button onClick={() => scroll("left")}>←</button>
          <button onClick={() => scroll("right")}>→</button>
        </div>
      </div>
      
      <div className="news-slider" ref={sliderRef}>
        {newsData.map((item, index) => (
       
    <div className="news-card">
      
        <div className="news-img">
            <img src={item.image} alt={item.title} height={200}/>
        </div>

        
        <div className="news-content">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            <div className="news-footer">
            <span className="date">{item.date}</span>
            <TfiArrowTopRight />
           
        </div>
        </div>
        </div>

        ))}
      </div>

      
      <div className="news-view">
        <button>View All News</button>
      </div>
    </section>
  );
};

export default LatestNews;
