import React, { useState } from "react";
import axios from "axios";
import { FaUsers, FaTimes, FaCheck } from "react-icons/fa"; // added FaCheck for button icon
import "../styles/pages.css"; // ✅ same stylesheet as other modals
import { BASE_URL } from "../config";

function AddMemberModal({ isOpen, onClose, familyId, refreshMembers }) {
  const [formData, setFormData] = useState({ IDNumber: "", relation: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${BASE_URL}/family_members/add`, {
        family_id: familyId,
        ...formData,
      });
      setFormData({ IDNumber: "", relation: "" });
      refreshMembers(); // Refresh member list after adding
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add member");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* Header */}
        <div className="modal-header">
          <FaUsers size={24} style={{ marginRight: "10px" }} />
          <FaTimes
            size={20}
            className="close-icon"
            onClick={onClose}
            style={{ cursor: "pointer" }}
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Account ID:</label>
              <input
                type="number"
                name="IDNumber"
                value={formData.IDNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Relation:</label>
              <input
                type="text"
                name="relation"
                value={formData.relation}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="submit-container">
            <button type="submit" className="submit-btn">
              <FaCheck style={{ marginRight: "6px" }} />
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMemberModal;
