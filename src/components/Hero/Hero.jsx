import React from "react";
import heroVideo from "../../assets/hero_video.mp4";
import { MdEditNote } from "react-icons/md";
import { LuMessageSquareText, LuUserCheck } from "react-icons/lu";
import { LiaIndustrySolid } from "react-icons/lia";
import { TbListDetails } from "react-icons/tb";
import { FaTasks } from "react-icons/fa";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      
      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero-video"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

     
      <div className="hero-overlay"></div>

    
      <div className="hero-content">
        <h2>Live. Learn. Lead.</h2>
        <p>Shaping Leaders Since 1882</p>

        <div className="hero-buttons">
          <button className="btn primary">
            <MdEditNote size={20} />
            Explore Admission
          </button>

          <button className="btn secondary">
            <LuMessageSquareText size={20} />
            Enquire Now
          </button>
        </div>
      </div>

      
      <div className="hero-actions">
        <button>
          <LiaIndustrySolid size={22} />
          <span>Our Business</span>
        </button>

        <button className="bordered">
          <LuUserCheck size={22} />
          <span>Parents Login</span>
        </button>

        <button className="bordered">
          <TbListDetails size={22} />
          <span>Office Details</span>
        </button>

        <button>
          <FaTasks size={22} />
          <span>Daily Tracks</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
