import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CompanyForm.css";

function CompanyForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setMessage("Please enter a company name");
      return;
    }

    try {
      setLoading(true);

      // Create new company with current date
      await axios.post("/api/companies", {
        name: formData.name,
        appliedDate: new Date().toISOString(),
      });
      setMessage("Company noted! 💭");

      setTimeout(() => {
        setMessage("");
        navigate("/");
      }, 1500);
    } catch (error) {
      setMessage("Failed to add company");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="company-form">
      <h2>Add Registration</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Company Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter company name"
            disabled={loading}
          />
        </div>

        <div className="button-group">
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Processing..." : "Submit"}
          </button>
        </div>
      </form>

      {message && (
        <div
          className={`message ${message.includes("noted") || message.includes("updated") ? "success" : "error"}`}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default CompanyForm;
