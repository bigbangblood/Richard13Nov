import React from "react";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import InfoCards from "./components/InfoCards";
import ContentSection from "./components/ContentSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Carousel />
      <InfoCards />
      <ContentSection />
      <Footer />
    </>
  );
}
