import React from "react";
import "./ContactSection.css";
import { FaClock, FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="contact-container">
      <div className="contact-info">
        <div className="info-box">
          <FaClock className="icon" />
          <p>9:30 am to 5:30 pm<br />(Weekdays)</p>
        </div>
        <div className="info-box">
          <FaMapMarkerAlt className="icon" />
          <p>
            Saath Charitable Trust<br />
            0/102, Nandanvan V, Nr. Prernatirth Derasar,<br />
            Jodhpur Tekra, Satellite, Ahmedabad - 380015, Gujarat, India.
          </p>
        </div>
        <div className="info-box">
          <FaEnvelope className="icon" />
          <p>mail@saath.org</p>
        </div>
        <div className="info-box">
          <FaPhone className="icon" />
          <p>+91-79-35164684</p>
        </div>
      </div>

      <div className="contact-form">
        <h2>GET IN TOUCH</h2>
        <form>
          <div className="form-row">
            <input type="text" placeholder="FIRST NAME *" required />
            <input type="text" placeholder="LAST NAME *" required />
          </div>
          <div className="form-row">
            <input type="tel" placeholder="PHONE NUMBER *" required />
            <input type="email" placeholder="EMAIL ADDRESS *" required />
          </div>
          <input type="text" placeholder="SUBJECT *" required />
          <textarea placeholder="MESSAGE" rows="4" />
          <button type="submit">SUBMIT →</button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
