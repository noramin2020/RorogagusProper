import React, { useState, useEffect, useRef } from "react";
import { FaTimes, FaUsers, FaCheck } from "react-icons/fa"; // ✅ using FaCheck for button
import "../styles/pages.css";
import { BASE_URL } from "../config";

function AddFamilyModal({ isOpen, onClose, familyData = null, refreshFamilies }) {
  const [formData, setFormData] = useState({
    family_name: "",
    head_id: "",
    spouse_id: "",
  });

  const modalRef = useRef();

  useEffect(() => {
    if (familyData) {
      setFormData({
        family_name: familyData.family_name || "",
        head_id: familyData.head_id || "",
        spouse_id: familyData.spouse_id || "",
      });
    } else {
      setFormData({ family_name: "", head_id: "", spouse_id: "" });
    }
  }, [familyData]);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (familyData && familyData.id) {
        // Update existing family
        await fetch(`${BASE_URL}/families/update/${familyData.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        alert("Family updated successfully!");
      } else {
        // Add new family
        await fetch(`${BASE_URL}/families/add`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        alert("Family added successfully!");
      }
      refreshFamilies();
      onClose();
    } catch (err) {
      alert("Failed to save family");
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={modalRef}>
        {/* Header with icons */}
        <div className="modal-header">
          <FaUsers size={24} style={{ marginRight: "10px" }} />
          <h2 style={{ flex: 1, margin: 0 }}>
            {familyData ? "Update Family" : "Add Family"}
          </h2>
          <FaTimes
            size={20}
            className="close-icon"
            onClick={onClose}
            title="Close"
            style={{ cursor: "pointer" }}
          />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Family Name:</label>
              <input
                type="text"
                name="family_name"
                value={formData.family_name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>Head ID:</label>
              <input
                type="number"
                name="head_id"
                value={formData.head_id}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>Spouse ID:</label>
              <input
                type="number"
                name="spouse_id"
                value={formData.spouse_id}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* ✅ Button is styled consistently */}
          <div className="submit-container">
            <button type="submit" className="submit-btn">
              <FaCheck style={{ marginRight: "6px" }} />
              {familyData ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddFamilyModal;
