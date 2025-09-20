// src/App.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";

// Import pages
import Home from "./Components/Home";
import ProviderSignUp from "./Components/ProviderSignUp";
import ProviderSignIn from "./Components/ProviderSignIn";
import SeekerSignUp from "./Components/SeekerSignUp";
import SeekerSignIn from "./Components/SeekerSignIn";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#29289f" }}>
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            CityAssist
          </Link>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/provider" element={<ProviderSignUp />} />
        <Route path="/provider-signin" element={<ProviderSignIn />} />
        <Route path="/seekersignup" element={<SeekerSignUp />} />
        <Route path="/seekersignin" element={<SeekerSignIn />} />
      </Routes>
    </Router>
  );
}

export default App;
