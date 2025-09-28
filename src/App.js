import axios from "axios"; // Using Axios to fetch data from backend
import React, { useEffect, useState } from "react";
import "./App.scss"; // using SCSS

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Menu from "./Menu/Menu";
import Hero from "./Hero/Hero";
import HomePage from "./HomePage/HomePage";
import Footer from "./Footer/Footer";
import AboutPage from "./AboutPage/AboutPage";
import LoginPage from "./LoginPage/LoginPage";

// Imports for Charts
import BudgetChart from "./BudgetChart";
import D3Chart from "./D3Chart";

function App() {
  const [budget, setBudget] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/budget")
      .then((res) => setBudget(res.data.myBudget))
      .catch((err) => console.error("Error fetching budget:", err));
  }, []);

  return (
    <Router>
      <Menu />
      <Hero />

      <div className="mainContainer">
        <Routes>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>

        {/* Chart + Data Section */}
        <div className="charts-section">
          {/* Budget data list */}
          <div className="budgetData">
            <h2>Budget Data (from API)</h2>
            <ul>
              {budget.map((item, idx) => (
                <li key={idx}>
                  {item.title}: ${item.budget}
                </li>
              ))}
            </ul>
          </div>

          {/* Chart.js Pie chart */}
          <div className="chartBox">
            <h2>Chart.js Pie Chart</h2>
            {budget.length > 0 && <BudgetChart budget={budget} />}
          </div>

          {/* D3.js Bar chart */}
          <div className="chartBox">
            <h2>D3.js Bar Chart</h2>
            {budget.length > 0 && <D3Chart budget={budget} />}
          </div>
        </div>
      </div>

      <Footer />
    </Router>
  );
}

export default App;
