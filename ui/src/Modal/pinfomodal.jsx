import React, { useState, useEffect } from "react";
import { FaRegUserCircle , FaTimes, FaCheck } from "react-icons/fa"; 
import { BASE_URL } from "../config";

function PinfoModal({ isOpen, onClose, onAdd, initialData }) {
  const [formData, setFormData] = useState({
    gender: "",
    c_status: "",
    DOB: "",
    Age: "",
    religion: "",
    nationality: ""
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        gender: initialData.gender || "",
        c_status: initialData.c_status || "",
        DOB: initialData.DOB || "",
        Age: initialData.Age || "",
        religion: initialData.religion || "",
        nationality: initialData.nationality || ""
      });
    }
  }, [initialData]);

  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newData = { ...formData, [name]: value };

    // ✅ Auto-update Age when DOB changes
    if (name === "DOB") {
      newData.Age = calculateAge(value);
    }

    setFormData(newData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData); // send both DOB and computed Age
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
                          <FaRegUserCircle  size={24} style={{ marginRight: "10px" }} />
                          <h2 style={{ flex: 1, margin: 0 }}>
                            {initialData ? "Update Personal" : "Add Personal"}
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
              Gender:
              <input
                type="text"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Civil Status:
              <input
                type="text"
                name="c_status"
                value={formData.c_status}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Date of Birth:
              <input
                type="date"
                name="DOB"
                value={formData.DOB}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Age:
              <input
                type="number"
                name="Age"
                value={formData.Age}
                readOnly
              />
            </label>
            </div>
            <div>
            <label>
              Religion:
              <input
                type="text"
                name="religion"
                value={formData.religion}
                onChange={handleChange}
                required
              />
            </label>
            </div>
            <div>
            <label>
              Nationality:
              <input
                type="text"
                name="nationality"
                value={formData.nationality}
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

export default PinfoModal;
