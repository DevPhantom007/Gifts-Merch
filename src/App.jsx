import React from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import PopularProducts from "./components/PopularProducts";
import CreativeSection from "./components/CreativeSection";
import ProductionSection from "./components/ProductionSection";
import CustomOrderSection from "./components/CustomOrderSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <Navbar />
      <Banner />
      <PopularProducts />
      <CreativeSection />
      <ProductionSection />
      <CustomOrderSection />
      <Footer />
    </div>
  );
}

export default App;
