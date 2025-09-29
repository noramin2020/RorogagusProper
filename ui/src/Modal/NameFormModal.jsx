import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUser, FaTimes, FaCheck } from "react-icons/fa";
import "../styles/pages.css";
import { BASE_URL } from "../config";

function NameFormModal({ isOpen, onClose, onAdded, userData }) {
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    extension: "",
    IDNumber: "",
    Position: "",
    ResidentType: "",
    HouseNo: "",
    ZoneNo: "",
  });

  useEffect(() => {
    if (userData) {
      setFormData((prev) => ({
        ...prev,
        first_name: userData.first_name || "",
        middle_name: userData.middle_name || "",
        last_name: userData.last_name || "",
        extension: userData.extension || "",
        IDNumber: userData.IDNumber || "", // ✅ prefill IDNumber
        Position: userData.Position || "",
        ResidentType: userData.ResidentType || "",
        HouseNo: userData.HouseNo || "",
        ZoneNo: userData.ZoneNo || "",
      }));
    }
  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (userData && userData.id) {
        // Update existing record
        await axios.put(`${BASE_URL}/name/update/${userData.id}`, formData);
        alert("Name updated successfully!");
      } else {
        // Add new name (IDNumber comes from login)
        await axios.post(`${BASE_URL}/name/add`, formData);
        alert("Name added successfully!");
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
        <div className="modal-header">
          <FaUser size={24} style={{ marginRight: "10px" }} />
          <h2>{userData && userData.id ? "Update Name" : "Add Name"}</h2>
          <FaTimes
            size={20}
            className="close-icon"
            onClick={onClose}
            style={{ cursor: "pointer" }}
          />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>First Name:</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>Middle Name:</label>
              <input
                type="text"
                name="middle_name"
                value={formData.middle_name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Last Name:</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>Extension:</label>
              <input
                type="text"
                name="extension"
                value={formData.extension}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Position:</label>
              <input
                type="text"
                name="Position"
                value={formData.Position}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>Resident Type:</label>
              <select
                name="ResidentType"
                value={formData.ResidentType}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Temporary">Temporary</option>
                <option value="Permanent">Permanent</option>
                <option value="Native">Native</option>
              </select>
            </div>
            <div>
              <label>House No:</label>
              <input
                type="number"
                name="HouseNo"
                value={formData.HouseNo}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>Zone No:</label>
              <select
                name="ZoneNo"
                value={formData.ZoneNo}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="1">Zone 1</option>
                <option value="2">Zone 2</option>
              </select>
            </div>
          </div>

          <div className="submit-container">
            <button type="submit" className="submit-btn">
              <FaCheck style={{ marginRight: "6px" }} />
              {userData && userData.id ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NameFormModal;
