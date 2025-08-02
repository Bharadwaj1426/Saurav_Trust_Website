import React from 'react';
import './FundersPartners.css';

const funders = [
  { name: 'Azim Premji Foundation', logo: '/Azim.png' },
  { name: 'Empower', logo: '/logos/empower.png' },
  { name: 'HDB Financial Services', logo: '/Hdfc.svg' },
  { name: 'Ford', logo: '/Ford.webp' },
  { name: 'Godrej', logo: '/Godrej_Logo.jpg' },
  { name: 'HSBC', logo: '/Hsbc.png' },
  { name: 'ITC Limited', logo: '/ITC_Limited.png' },
  { name: 'La-Gajjar', logo: '/logos/lagajjar.png' },
  { name: 'Mobile Creches', logo: '/mobile.png' },
  { name: 'Asian Paints', logo: '/AsianPants.png' },
  { name: 'SHIVIA', logo: '/logos/shivia.png' },
  { name: 'United Way Mumbai', logo: '/logos/united_way.png' },
  { name: 'WIN Foundation', logo: '/logos/win.png' }
];

const FundersPartners = () => {
  return (
    <div className="partners-container">
      <h1>Funders &amp; Partners</h1>
      <div className="logo-grid">
        {funders.map((funder, index) => (
          <div className="logo-card" key={index}>
            <img src={funder.logo} alt={funder.name} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FundersPartners;

