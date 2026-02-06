import React, { useRef } from "react";
import "./Announcements.css";

const announcements = [
  { month: "Feb", day: "10", title: "CBSE: Annual Examination Syllabus (VII to XI)" },
  { month: "Feb", day: "07", title: "CI: Annual Examination Time Table 2024-25" },
  { month: "Feb", day: "07", title: "Annual Examination Time Table 2024-25 (VII to IX)" },
  { month: "Feb", day: "07", title: "Annual Examination Time Table 2024-25 (X and XII)" },
  { month: "Feb", day: "06", title: "Annual Examination Time Table 2024-25 (X and XII)" },
  { month: "Feb", day: "02", title: "Annual Examination Time Table 2024-25 (X and XII)" },
  { month: "Jan", day: "30", title: "Annual Examination Time Table 2024-25 (X and XII)" }
];

const Announcements = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <section className="announcements">
     
      <div className="ann-header">
        <div>
          <h2>DC Announcements</h2>
          <p>Stay ahead with real-time updates and notices from Daly College administration.</p>
        </div>

        <div className="nav-buttons">
          <button onClick={scrollLeft}>←</button>
          <button onClick={scrollRight}>→</button>
        </div>
      </div>

      
      <div className="filters">
        <button className="active">Important Notices</button>
        <button>Junior School Byte</button>
        <button>Academic Calendar</button>
      </div>

      
      <div className="slider" ref={sliderRef}>
        {announcements.map((item, index) => (
          <div className="card" key={index}>
            <div className="group-hover">
            <div className="date-box">
              <span className="month">{item.month}</span>
              <span className="day">{item.day}</span>
            </div>
            </div>
            <p className="title">{item.title}</p>
          </div>
        ))}
      </div>

      
      <div className="view-all">
        <button>View All</button>
      </div>
    </section>
  );
};

export default Announcements;
