import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Component/Layouts/Header/Header";
import Footer from "./Component/Layouts/Footer/Footer";

// Pages
import Home from "./Component/Pages/Home/Home";
import OurWork from "./Component/Pages/Home/OurWork";
import UNGoals from "./Component/Pages/Home/UNGoals";
import FundersPartners from "./Component/Pages/Home/FundersPartners";
import VisionMission from "./Component/Pages/AboutUs/VisionMission";
import OurPresence from "./Component/Pages/AboutUs/OurPresence";
import OurStory from "./Component/Pages/AboutUs/OurStory";
import EducationSection from "./Component/Pages/OurWork/EducationSection";
import ContactSection from "./Component/Pages/Contact/ContactSection"
import DonationBox from "./Component/Pages/Donate/DonationBox";
function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-work" element={<OurWork />} />
        {/* <Route path="/impact" element={<ImpactStats />} /> */}
        <Route path="/resources" element={<UNGoals />} />
        <Route path="/funders-partners" element={<FundersPartners />} />
        <Route path="/about" element={<VisionMission />} />
        <Route path="/our-presence" element={<OurPresence />} />
        <Route path="/our-story" element={<OurStory />} />
        {/* <Route path="/education-section" element={<EducationSection/>}/> */}
        <Route path="/contact" element={<ContactSection/>}/>
        <Route path="/donate" element={<DonationBox/>}/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
