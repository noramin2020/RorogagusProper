import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/pages.css";
import { BASE_URL } from "../config";
import { FaBook, FaTimes, FaUsers, FaCheck } from "react-icons/fa"; // ✅ using FaCheck for button
function MoralModal({ isOpen, onClose, onAdded, userData }) {
  const [formData, setFormData] = useState({
    Record: "",
    RecordName: "",
  });

  // Pre-fill form if editing
  useEffect(() => {
    if (userData) {
      setFormData({
        Record: userData.Record || "",
        RecordName: userData.RecordName || "",
      });
    } else {
      setFormData({
        Record: "",
        RecordName: "",
      });
    }
  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (userData) {
        // UPDATE
        await axios.put(
          `${BASE_URL}/moral/update/${userData.id}`,
          formData
        );
        alert("Moral record updated successfully!");
      } else {
        // ADD
        await axios.post(`${BASE_URL}/moral/add`, formData);
        alert("Moral record added successfully!");
      }

      if (onAdded) onAdded();
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Submission failed");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* Header with icons */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
          <FaBook size={24} style={{ marginRight: "10px" }} />
          <h2 style={{ flex: 1, margin: 0 }}>
            {userData ? "Update Moral Record" : "Add Moral Record"}
          </h2>
          <FaTimes size={20} style={{ cursor: "pointer" }} onClick={onClose} />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Record Name:</label>
              <select
                name="RecordName"
                value={formData.RecordName}
                onChange={handleChange}
                required
              >
                <option value="No Record">No Record</option>
                <option value="Cleared">Cleared</option>
                <option value="Disciplinary Record">Disciplinary Record</option>
                <option value="Conduct Record">Conduct Record</option>
                <option value="Moral Record">Moral Record</option>
                <option value="Infraction Record">Infraction Record</option>
                <option value="Compliance Record">Compliance Record</option>
                <option value="Community Record">Community Record</option>
              </select>
            </div>
          </div>

          {/* Centered submit button */}
          <div className="submit-container">
            <button type="submit" className="submit-btn">
                          <FaCheck style={{ marginRight: "6px" }} />
                          {userData ? "Update" : "Add"}
                        </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MoralModal;
