import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CompanyInfo.css";

function CompanyInfo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCompany();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchCompany = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/companies/${id}`);
      setCompany(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch company details");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${company.name}"?`)) {
      try {
        await axios.delete(`/api/companies/${id}`);
        navigate("/");
      } catch (error) {
        setError("Failed to delete company");
        console.error(error);
      }
    }
  };

  if (loading) {
    return (
      <div className="company-info">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="company-info">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="company-info">
        <p>Company not found</p>
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="company-info">
      <div className="company-details-card">
        <h1>{company.name}</h1>
        <div className="company-meta">
          <p className="date-added">
            📅 Added: {formatDate(company.appliedDate)}
          </p>
          <p className="days-ago">⏱️ {company.daysAgo} days ago</p>
        </div>

        <div className="action-buttons">
          <button className="delete-btn" onClick={handleDelete}>
            🗑️ Delete Company
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompanyInfo;
