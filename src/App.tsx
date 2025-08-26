// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import Contact from "./components/Contact";
import AboutUs from "./components/AboutUs";
import WhyRisingsun from "./components/AboutUs/WhyRisingsun";
import CustomerReviews from "./components/AboutUs/CustomerReviews";
import Careers from "./components/AboutUs/Careers"
import RceCertified from "./components/AboutUs/RceCertified"

import OffGridSolar from "./components/pages/OffGridSolar";
import OnGridSolar from "./components/pages/OnGridSolar";
import OurPromise from "./components/pages/OurPromise"

import IndustrialSolar from "./components/pages/services/IndustrialSolar";
import CommercialSolar from "./components/pages/services/CommercialSolar";
import ResidentialSolar from "./components/pages/services/ResidentialSolar";
import PrivacyPolicy from "./components/P&P/PrivacyPolicy";

import Faqs from "./components/Support/Faqs"
import SolarInsights from "./components/Support/SolarInsights"


// 🆕 import the blog page
import BlogPage from "./components/pages/BlogPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Blog1 from "./components/pages/blog/blog1";
import Blog2 from "./components/pages/blog/blog2";
import SolarCalculator from "./components/Home/SolarCalculator";
function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about_us" element={<AboutUs />} />
        <Route path="/why-rising-sun" element={<WhyRisingsun />} />
        <Route path="/customer-reviews" element={<CustomerReviews />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/certified_installer_page" element={<RceCertified />} />
        <Route path="/contact" element={<Contact />} />

        {/* solar-service detail pages */}
        <Route path="/off-grid" element={<OffGridSolar />} />
        <Route path="/on-grid" element={<OnGridSolar />} />
        <Route path="/our-promise" element={<OurPromise/>}/>
        <Route path="/industrial_Solar_Solutions" element={<IndustrialSolar />} />
        <Route path="/commercial_Solar_Solutions" element={<CommercialSolar />} />
        <Route path="/Residential_Solar_Solutions" element={<ResidentialSolar />} />

        <Route path="/blog/blog1" element={<Blog1 />} />

        {/* legal */}
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />

        {/* support */}
        <Route path="/faqs" element={ <Faqs/>}/>
        <Route path="/solar-insights" element={ <SolarInsights/>}/>

          {/* 🆕 blog route */}
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/blog2" element={<Blog2 />} />

        <Route path="/SolarCalculator" element={<SolarCalculator />} />

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
