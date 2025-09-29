import React, { useState, useEffect } from "react";
import { FaPhoneSquare , FaTimes, FaCheck } from "react-icons/fa"; 
function CinfoModal({ isOpen, onClose, onAdd, initialData }) {
  const [formData, setFormData] = useState({
    gmail: "",
    c_no: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        gmail: initialData.gmail || "",
        c_no: initialData.c_no || "",
      });
    }
  }, [initialData]);
  

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
                  <FaPhoneSquare  size={24} style={{ marginRight: "10px" }} />
                  <h2 style={{ flex: 1, margin: 0 }}>
                    {initialData ? "Update Contact" : "Add Contact"}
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
            <label>
              Gmail:
              <input
                type="text"
                name="gmail"
                value={formData.gmail}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Contact No.:
              <input
                type="text"
                name="c_no"
                value={formData.c_no}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          </div>
          
            <div className="submit-container">
                        <button type="submit" className="submit-btn">
                          <FaCheck style={{ marginRight: "6px" }} />
                          {initialData ? "Update" : "Add"}
                        </button>
                      </div>
        
        </form>
      </div>
    </div>
  );
}

export default CinfoModal;
