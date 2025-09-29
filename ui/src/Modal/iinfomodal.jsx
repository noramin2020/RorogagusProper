import React, { useState, useEffect } from "react";
import { FaMoneyBillAlt , FaTimes, FaCheck } from "react-icons/fa"; // added FaCheck for button icon

function IinfoModal({ isOpen, onClose, onAdd, initialData }) {
  const [formData, setFormData] = useState({
    occupation: "",
    fmi: "",
    Placeofwork: "",
    Office: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        occupation: initialData.occupation || "",
        fmi: initialData.fmi || "",
      });
    }
  }, [initialData]);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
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
                        <FaMoneyBillAlt size={24} style={{ marginRight: "10px" }} />
                        <h2 style={{ flex: 1, margin: 0 }}>
                          {initialData ? "Update Income" : "Add Income"}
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
              Occupation:
              <input
                type="text"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              FMI:
              <input
                type="text"
                name="fmi"
                value={formData.fmi}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Place of Work:
              <input
                type="text"
                name="Placeofwork"
                value={formData.Placeofwork}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Office Name:
              <input
                type="text"
                name="Office"
                value={formData.Office}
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

export default IinfoModal;
