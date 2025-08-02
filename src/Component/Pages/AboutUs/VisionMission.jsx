import React from 'react';
import './VisionMission.css';
import OurPresence from './OurPresence';
import OurStory from './OurStory';
import EducationSection from '../OurWork/EducationSection';

const VisionMission = () => {
  return (
    <>
    <div className="vision-mission-container">
      <div className="card">
        <div className="icon-container">
          <img src="/vision.png" alt="Vision Icon" />
        </div>
        <div className="text-content">
          <h2>Our Vision</h2>
          <p>
            Saath envisions inclusive and empowered communities and individuals
          </p>
        </div>
      </div>

      <div className="card">
        <div className="icon-container">
          <img src="/misson.png" alt="Mission Icon" />
        </div>
        <div className="text-content">
          <h2>Our Mission</h2>
          <p>
            To make human settlements equitable living environments where all
            residents and vulnerable people have access to health, education,
            essential infrastructure services and livelihood options,
            irrespective of their economic and social status.
          </p>
        </div>
      </div>
    </div>
    <div>
      <OurPresence/>
    </div>
    <div>
      <OurStory/>
    </div>
    </>
  );
};

export default VisionMission; 