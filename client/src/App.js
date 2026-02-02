import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Dashboard from "./components/Dashboard";
import CompanyForm from "./components/CompanyForm";
import CompanyInfo from "./components/CompanyInfo";

function App() {
  return (
    <Router>
      <div className="App">
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/form" element={<CompanyForm />} />
            <Route path="/companyInfo/:id" element={<CompanyInfo />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
