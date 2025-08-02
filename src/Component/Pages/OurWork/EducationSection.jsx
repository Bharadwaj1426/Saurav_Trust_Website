import React from "react";
import "./EducationSection.css";
import { FaBookOpen, FaGraduationCap, FaChalkboardTeacher, FaUtensils } from "react-icons/fa";
const features = [
  {
    icon: <FaBookOpen />,
    title: "Child Education",
  },
  {
    icon: <FaGraduationCap />,
    title: "Scholarships",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "School Retention",
  },
  {
    icon: <FaUtensils />,
    title: "Child Nutrition",
  },
];

const EducationSection = () => {
  return (
    <section className="education-section">
      <div className="overlay">
        <h1>
          Nurturing minds, empowering futures — holistic education for every child and youth
        </h1>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="icon">{feature.icon}</div>
              <div className="title">{feature.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
