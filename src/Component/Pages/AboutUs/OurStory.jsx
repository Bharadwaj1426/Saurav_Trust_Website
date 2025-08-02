import React from "react";
import "./OurStory.css";

const OurStory = () => {
  return (
    <section className="our-story-section">
      <div className="story-container">
        <h2>Our Story</h2>
        <p>
          Saath Charitable Trust was founded in 1989 in Ahmedabad, when a group of passionate individuals came together to address the stark inequalities in urban slums and neglected communities. Their shared belief was simple yet powerful — that development must include everyone, especially those most often left behind. Inspired by the idea that real change starts at the grassroots, Saath was created as a platform to work with communities, not just for them.
        </p>

        <p>
          The early 1990s marked a period of rapid urbanization and economic growth in India. But while cities expanded and markets flourished, thousands of families were left without access to basic services — healthcare, education, clean housing, and livelihoods. Saath recognized this gap and stepped in to bridge it, adopting a model that integrates multiple services for holistic community development.
        </p>

        <div className="story-image-container">
          <img src="/Ourstory.png" alt="Saath story session" className="story-image" />
        </div>

        <p>
          With time, Saath evolved into a dynamic and deeply rooted social institution. What began as a small initiative grew into a movement — reaching slum dwellers, street vendors, migrant families, youth, women, children, and marginalized workers across Gujarat and other parts of India. Our work has always focused on dignity, inclusion, and opportunity.
        </p>

        <p>
          The journey hasn’t been easy. We have often chosen the unconventional path — designing people-first programs, co-creating solutions with communities, applying professional management principles to development, and pioneering the concept of civic-driven change. But each challenge has only strengthened our resolve.
        </p>

        <p>
          Today, Saath stands as a testimony to the power of partnership — between people, purpose, and progress.
        </p>
      </div>
    </section>
  );
};

export default OurStory;
