import React from "react";
import "./Home.css";
import ImpactStats from "./ImpactStats";
import OurWork from "./OurWork";
import UNGoals from "./UNGoals";
import FundersPartners from "./FundersPartners";

const Home = () => {
  return (
    <>
      <div className="saath-container">
        <div className="overlay-content">
          <h1 className="saath-title">SAATH</h1>
          <hr className="title-underline" />
          <h2 className="saath-subtitle">Charitable Trust</h2>
          <p className="saath-description">
            Saath is a Public Charitable Trust, founded in 1989. The
            organization with the vision of creating including urban societies
            is dedicated to empowering the marginalized communities, by
            providing livelihood opportunities, access to health care,
            education, financial literacy and inclusion through varied
            interventions developed organically in a participatory manner. The
            goal is to build ownership from within the community to ensure
            sustainability and impactful transformations. Saath Charitable Trust
            believes in building inclusive cities where everyone can thrive and
            works with marginalized communities—especially informal sector
            workers, migrants, and slum residents while partnering with citizens
            and other stakeholders to realise this vision.
          </p>
          <button className="view-more-button">View More</button>
        </div>

        {/* <div className="arrow left">‹</div>
      <div className="arrow right">›</div> */}
      </div>
      <div>
        <OurWork />
      </div>
      <div>
        <ImpactStats />
      </div>
      <div>
        <UNGoals />
      </div>
      <div>
        <FundersPartners />
      </div>
    </>
  );
};

export default Home;
