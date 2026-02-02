import React from "react";
import "./CompanyBox.css";

function CompanyBox({ company }) {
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

  return (
    <div
      className="company-box"
      style={{ backgroundColor: getColorClass(company.color) }}
    >
      <div className="company-content">
        <h3 className="company-name">{company.name}</h3>
        <p className="company-date">{formatDate(company.appliedDate)}</p>
      </div>
    </div>
  );
}

export default CompanyBox;
