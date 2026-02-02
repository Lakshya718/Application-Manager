import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ManageCompanies.css";

function ManageCompanies({ refreshTrigger, onCompanyDeleted }) {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteMessage, setDeleteMessage] = useState("");

  useEffect(() => {
    fetchCompanies();
  }, [refreshTrigger]);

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

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await axios.delete(`/api/companies/${id}`);
        setCompanies(companies.filter((c) => c._id !== id));
        setDeleteMessage(`Deleted "${name}" ✓`);
        setTimeout(() => setDeleteMessage(""), 3000);
        onCompanyDeleted();
      } catch (err) {
        console.error("Failed to delete company", err);
        setDeleteMessage("Failed to delete company");
      }
    }
  };

  const getColorClass = (color) => {
    const colorMap = {
      red: "#ef4444",
      blue: "#3b82f6",
      green: "#10b981",
    };
    return colorMap[color] || "#10b981";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusText = (color) => {
    if (color === "red") return "This Week";
    if (color === "blue") return "Last 2 Weeks";
    return "3+ Weeks";
  };

  if (loading) {
    return (
      <div className="manage-companies">
        <p>Loading companies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="manage-companies">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="manage-companies">
      <h2>📋 Manage Companies</h2>

      {companies.length === 0 ? (
        <p className="no-companies">No companies to manage.</p>
      ) : (
        <>
          <div className="companies-list">
            {companies.map((company) => (
              <div key={company._id} className="company-item">
                <div className="company-details">
                  <h3>{company.name}</h3>
                  <div className="company-meta">
                    <span className="meta-info">
                      📅 {formatDate(company.appliedDate)}
                    </span>
                    <span className="meta-info">⏱️ {company.daysAgo} days</span>
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getColorClass(company.color) }}
                    >
                      {getStatusText(company.color)}
                    </span>
                  </div>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(company._id, company.name)}
                  title="Delete company"
                >
                  🗑️ Delete
                </button>
              </div>
            ))}
          </div>

          {deleteMessage && (
            <div className="delete-message success">{deleteMessage}</div>
          )}
        </>
      )}
    </div>
  );
}

export default ManageCompanies;
