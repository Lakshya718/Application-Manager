import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";
import CompanyBox from "./CompanyBox";

function Dashboard() {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/companies");
      setCompanies(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch companies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <p>Loading companies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {companies.length === 0 ? (
        <p className="no-companies">
          No companies in your mind yet. Click the register button to add one!
        </p>
      ) : (
        <div className="companies-grid">
          {companies.map((company) => (
            <div
              key={company._id}
              onClick={() => navigate(`/companyInfo/${company._id}`)}
              className="company-box-wrapper"
            >
              <CompanyBox company={company} />
            </div>
          ))}
        </div>
      )}

      <button
        className="floating-register-btn"
        onClick={() => navigate("/form")}
        title="Register new company"
      >
        ➕
      </button>
    </div>
  );
}

export default Dashboard;
