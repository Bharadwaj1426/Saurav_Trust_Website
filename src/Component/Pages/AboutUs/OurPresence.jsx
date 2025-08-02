import React from "react";
import "./OurPresence.css";

const OurPresence = () => {
  return (
    <section className="presence-section">
      <div className="presence-container">
        {/* Left Side: Map */}
        <div className="map-container">
          <img src="/Map.png" alt="India Map Presence" className="map-image" />
        </div>

        {/* Right Side: Text Content */}
        <div className="text-content">
          <h2>Our Presence</h2>
          <p>
            From the bustling streets of urban India to the underserved pockets
            of rural communities, Saath Charitable Trust has built a strong
            presence across multiple states, with a deep-rooted foundation in
            Ahmedabad, Gujarat.
          </p>

          <p>
            Over the past three decades, Saath’s work has expanded from a single
            slum in Ahmedabad to a broad network of interventions across{" "}
            <strong>Gujarat, Rajasthan, Maharashtra, Uttar Pradesh</strong>, and{" "}
            <strong>Bihar</strong>—impacting lives in both metropolitan cities
            and remote villages.
          </p>

          <ul>
            <li>Urban Resource Centres in slum communities</li>
            <li>Skill development centers for youth and women</li>
            <li>Community-based health and financial inclusion projects</li>
            <li>
              Digital empowerment and livelihood initiatives across states
            </li>
          </ul>

          <p>
            Through a decentralized and participatory approach, we ensure that
            each region’s unique social, cultural, and economic context is
            respected and integrated into program design. Whether we work in
            urban settlements or tribal belts, our focus remains the same:
            empowering people, building dignity, and creating pathways to
            self-reliance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurPresence;
