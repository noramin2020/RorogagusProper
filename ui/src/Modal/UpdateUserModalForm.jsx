import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/modal.css";
import { BASE_URL } from "../config";

function UpdateUserModalForm({ isOpen, onClose, userData, onUpdate }) {
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    extension: "",
    Position: "",
    ResidentType: "",
    HouseNo: "",
    ZoneNo: "",
    id: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userData) {
      setFormData({
        first_name: userData.first_name || "",
        middle_name: userData.middle_name || "",
        last_name: userData.last_name || "",
        extension: userData.extension || "",
        Position: userData.Position || "",
        ResidentType: userData.ResidentType || "",
        HouseNo: userData.HouseNo || "",
        ZoneNo: userData.ZoneNo || "",
        id: userData.id || "",
      });
    } else {
      // Clear form for new user
      setFormData({
        first_name: "",
        middle_name: "",
        last_name: "",
        extension: "",
        Position: "",
        ResidentType: "",
        HouseNo: "",
        ZoneNo: "",
        id: "",
      });
    }
  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!formData.first_name || !formData.last_name || !formData.Position || !formData.ResidentType) {
      setError("All required fields must be filled.");
      setLoading(false);
      return;
    }

    try {
      if (userData) {
        // UPDATE existing user
        const res = await axios.put(`${BASE_URL}/name/update/${formData.id}`, formData);
        alert(res.data.message);
      } else {
        // ADD new user
        const resLogin = await axios.post(`${BASE_URL}login/add`, formData);
        const account_id = resLogin.data.id;
        await axios.post(`${BASE_URL}/name/add`, { ...formData, account_id });
        alert("User added successfully!");
      }

      onUpdate(); // Refresh table
      onClose();  // Close modal
    } catch (err) {
      setError(err.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{userData ? "Update User" : "Add User"}</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-grid">
            {["first_name", "middle_name", "last_name", "extension", "Position"].map((field) => (
              <div key={field}>
                <label>{field.replace(/_/g, " ")}:</label>
                <input
                  type="text"
                  name={field}
                  value={formData[field] || ""}
                  onChange={handleChange}
                  required={["first_name", "last_name", "Position"].includes(field)}
                />
              </div>
            ))}

            <div>
              <label>Resident Type:</label>
              <select
                name="ResidentType"
                value={formData.ResidentType || ""}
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
                value={formData.HouseNo || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Zone No:</label>
              <select
                name="ZoneNo"
                value={formData.ZoneNo || ""}
                onChange={handleChange}
                required
              >
                <option value="">Select Zone</option>
                <option value="1">Zone 1</option>
                <option value="2">Zone 2</option>
              </select>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
          <div className="modal-buttons">
            <button type="submit" disabled={loading}>
              {loading ? (userData ? "Updating..." : "Adding...") : userData ? "Update" : "Add"}
            </button>
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateUserModalForm;
