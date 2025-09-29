import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/modal.css";
import { FaUser, FaTimes, FaCheck } from "react-icons/fa";
import { BASE_URL } from "../config";

function UpdateLoginModalForm({ isOpen, onClose, loginData, onUpdate }) {
  const [formData, setFormData] = useState({ ...loginData });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (loginData) setFormData(loginData);
  }, [loginData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!formData.IDNumber || !formData.UserType || !formData.Password) {
      setError("All fields are required.");
      setLoading(false);
      return;
    }

    if (formData.Password && formData.Password.length < 8) {
      setError("Password must be at least 8 characters.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.put(
        `${BASE_URL}/login/update/${formData.id}`,
        formData
      );
      alert(res.data.message);
      onUpdate();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* ✅ Modal Header with shared class */}
        <div className="modal-header">
          <FaUser size={24} style={{ marginRight: "10px" }} />
          <h2 style={{ flex: 1, margin: 0 }}>Update Login</h2>
          <FaTimes
            size={20}
            className="close-icon"
            onClick={onClose}
            style={{ cursor: "pointer" }}
          />
        </div>

        <form onSubmit={handleUpdate}>
          <div className="form-grid">
            {["IDNumber", "UserType", "Password"].map((field) => (
              <div key={field}>
                <label>{field.replace(/_/g, " ")}:</label>
                <input
                  type={field === "Password" ? "password" : "text"}
                  name={field}
                  value={formData[field] || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
          </div>

          {error && <div className="error-message">{error}</div>}

          {/* ✅ Submit button consistent with other modals */}
          <div className="submit-container">
            <button type="submit" className="submit-btn" disabled={loading}>
              <FaCheck style={{ marginRight: "6px" }} />
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateLoginModalForm;
