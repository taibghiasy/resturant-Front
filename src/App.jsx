import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/ Home";
import Menu from "./pages/Menu";
import Categories from "./pages/ Categories"
import CategoryDetail from "./pages/CategoryDetail";
import Reservations from "./pages/Reservations";
import Contact from "./pages/Contact";
import MyPacket from "./pages/MyPacket";

const App = () => {
  return (
    <Router>
      <Navbar />
      <main className="min-h-screen  mx-auto  ">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:id" element={<CategoryDetail />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<MyPacket />} />
          

        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
