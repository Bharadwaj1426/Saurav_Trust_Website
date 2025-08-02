import React from "react";
import "./OurWork.css";
import EducationSection from "../OurWork/EducationSection";

const workItems = [
  {
    icon: "🌿", // Replace with image or SVG if needed
    title: "Livelihood and Circular Economy",
  },
  {
    icon: "📘",
    title: "Education",
  },
  {
    icon: "💖",
    title: "Healthcare",
  },
  {
    icon: "🏠",
    title: "Livable Spaces / Neighbourhoods",
  },
  {
    icon: "💰",
    title: "Financial and Digital Literacy",
  },
  {
    icon: "☀️",
    title: "Climate Resilience",
  },
];

const OurWork = () => {
  return (
    <>
    <div className="our-work-section">
      <h2 className="section-title">Our Work</h2>
      <div className="work-grid">
        {workItems.map((item, index) => (
          <div className="work-card" key={index}>
            <div className="work-icon">{item.icon}</div>
            <div className="work-title">{item.title}</div>
          </div>
        ))}
      </div>
    </div>
    <div>
      <EducationSection/>
    </div>
    </>
  );
};

export default OurWork;
