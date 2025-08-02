import React from "react";
import "./ImpactStats.css";

const data = [
  {
    icon: "🤝",
    number: "44,820+",
    label: "Households supported through Area Development Programs",
  },
  {
    icon: "🎓",
    number: "23,000+",
    label: "Children supported through Educational Programs",
  },
  {
    icon: "❤️‍🩹",
    number: "822,040+",
    label: "Individuals supported through Health Programs",
  },
  {
    icon: "📩",
    number: "76,788+",
    label: "Youths & Women supported through Livelihood Programs",
  },
  {
    icon: "💰",
    number: "30,000+",
    label: "Individuals supported through Financial Inclusion Services",
  },
  {
    icon: "⚙️",
    number: "100,000+",
    label: "People assisted through linkages to Social Security & Govt Schemes",
  },
];

const ImpactStats = () => {
  return (
    <div className="impact-container">
      {data.map((item, index) => (
        <div key={index} className="impact-box">
          <div className="impact-icon">{item.icon}</div>
          <div className="impact-number">{item.number}</div>
          <div className="impact-label">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

export default ImpactStats;
