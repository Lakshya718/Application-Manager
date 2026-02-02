const express = require("express");
const router = express.Router();
const Company = require("../models/Company");

// Get all companies
router.get("/", async (req, res) => {
  try {
    const companies = await Company.find().sort({ appliedDate: -1 });

    // Add color status based on date difference
    const companiesWithStatus = companies.map((company) => {
      const now = new Date();
      const appliedDate = new Date(company.appliedDate);
      const diffInDays = Math.floor(
        (now - appliedDate) / (1000 * 60 * 60 * 24),
      );

      let color = "red"; // Default for > 2 weeks
      if (diffInDays <= 7) {
        color = "green"; // Within one week
      } else if (diffInDays <= 14) {
        color = "blue"; // Between 1-2 weeks
      }

      return {
        ...company.toObject(),
        color,
        daysAgo: diffInDays,
      };
    });

    res.json(companiesWithStatus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a single company by ID
router.get("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ error: "Company not found" });
    }

    // Add color status based on date difference
    const now = new Date();
    const appliedDate = new Date(company.appliedDate);
    const diffInDays = Math.floor((now - appliedDate) / (1000 * 60 * 60 * 24));

    let color = "red"; // Default for > 2 weeks
    if (diffInDays <= 7) {
      color = "green"; // Within one week
    } else if (diffInDays <= 14) {
      color = "blue"; // Between 1-2 weeks
    }

    const companyWithStatus = {
      ...company.toObject(),
      color,
      daysAgo: diffInDays,
    };

    res.json(companyWithStatus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a company
router.post("/", async (req, res) => {
  try {
    const { name, appliedDate } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Company name is required" });
    }

    const newCompany = new Company({
      name,
      appliedDate: appliedDate ? new Date(appliedDate) : new Date(),
    });

    const savedCompany = await newCompany.save();
    res.status(201).json(savedCompany);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a company
router.put("/:id", async (req, res) => {
  try {
    const { name, appliedDate } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Company name is required" });
    }

    const updatedCompany = await Company.findByIdAndUpdate(
      req.params.id,
      {
        name,
        appliedDate: appliedDate ? new Date(appliedDate) : new Date(),
      },
      { new: true },
    );

    if (!updatedCompany) {
      return res.status(404).json({ error: "Company not found" });
    }

    res.json(updatedCompany);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a company
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Company.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Company not found" });
    }
    res.json({ message: "Company deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
