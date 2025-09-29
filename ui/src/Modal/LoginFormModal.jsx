import React, { useState } from "react";
import axios from "axios";
import { FaUser, FaTimes, FaCheck } from "react-icons/fa";
import { BASE_URL } from "../config";
import "../styles/pages.css";

function LoginFormModal({ isOpen, onClose, onCreated }) {
  const [formData, setFormData] = useState({
    IDNumber: "",
    UserType: "",
    Password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${BASE_URL}/login/add`, formData);
      const IDNumber = res.data.IDNumber || formData.IDNumber;
      alert("Login created successfully!");
      if (onCreated) onCreated(IDNumber);
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login creation failed");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <FaUser size={24} style={{ marginRight: "10px" }} />
          <h2>Create Login</h2>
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
              <label>ID Number:</label>
              <input
                type="text"
                name="IDNumber"
                value={formData.IDNumber}
                onChange={handleChange}
                required
              />
            </div>
           <div>
  <label>User Type:</label>
  <select
    name="UserType"
    value={formData.UserType}
    onChange={handleChange}
    required
  >
    <option value="">-- Select User Type --</option>
    <option value="user">User</option>
    <option value="official">Official</option>
  </select>
</div>
            <div>
              <label>Password:</label>
              <input
                type="password"
                name="Password"
                value={formData.Password}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="submit-container">
            <button type="submit" className="submit-btn">
              <FaCheck style={{ marginRight: "6px" }} /> Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginFormModal;
