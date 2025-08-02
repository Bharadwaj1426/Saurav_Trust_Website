import React from "react";
import "../Footer/Footer.css"; // Optional: if you want to use external CSS

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-top">
        <div className="footer-about">
          <img src="/imag.jpg" alt="SAATH Logo" className="logo" />
          <p>
            SAATH, founded in 1989 and based in Ahmedabad, Gujarat, is an Indian
            NGO registered as a Public Charitable Trust.
          </p>
          <button className="donate-button">Donate Now</button>
        </div>

        <div className="footer-work">
          <h4>Our Work</h4>
          <ul>
            <li>Livable Spaces</li>
            <li>Education</li>
            <li>Livelihood and Circular Economy</li>
            <li>Healthcare</li>
            <li>Financial and Digital Literacy</li>
            <li>Climate Resilience</li>
            <li>Audited Accounts</li>
            <li>FCRA Reports</li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>
            📍 Saath Charitable Trust
            <br />
            0/102, Nandanvan V, Nr. Prernatirth Derasar, Jodhpur Tekra,
            <br />
            Satellite, Ahmedabad - 380015, Gujarat, India.
          </p>
          <p>📧 mail@saath.org</p>
          <p>📞 +91-79-35164684</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="social-icons">
          <a href="#">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="#">
            <i className="fab fa-youtube"></i>
          </a>
          <a href="#">
            <i className="fab fa-wordpress"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
