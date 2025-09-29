import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { BASE_URL } from "../config";
import { FaTimes, FaCheck, FaFileAlt } from "react-icons/fa"; // ✅ Icons
import "../styles/pages.css";

function CertRequestModal({ isOpen, onClose, onAdded }) {
  const userID = localStorage.getItem("IDNumber") || "";

  const [formData, setFormData] = useState({
    certificate_type: "",
    porpuse: "",
    Family_memberID: "",
  });

  const [familyMembers, setFamilyMembers] = useState([]);
  const modalRef = useRef();

  // ✅ Fetch family members when modal opens
  useEffect(() => {
    if (!isOpen || !userID) return;

    const fetchFamilyMembers = async () => {
      try {
        // Step 1: get family_id of current user
        const familyRes = await axios.get(`${BASE_URL}/userfamily/${userID}`);
        const familyId = familyRes.data.family_id;

        if (!familyId) {
          setFamilyMembers([]);
          return;
        }

        // Step 2: get all members in that family
        const membersRes = await axios.get(
          `${BASE_URL}/family_membersfull/${familyId}`
        );

        // Assume backend returns objects like { IDNumber, first_name, last_name }
        const members = (membersRes.data || []).map((m) => ({
  IDNumber: m.IDNumber,
  name: m.name,        // ✅ backend already provides name
  relation: m.relation // ✅ backend already provides relation
}));
setFamilyMembers(members);



      } catch (err) {
        console.error("Error fetching family members:", err);
        alert("Failed to fetch family members.");
      }
    };

    fetchFamilyMembers();
  }, [isOpen, userID]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  // ✅ Generate Request Number: IDNumber + 5 random digits
  const generateRequestNo = () => {
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    return `${userID}-${randomDigits}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.certificate_type || !formData.porpuse) {
      alert("Please fill all required fields.");
      return;
    }

    const requestNo = generateRequestNo();

    try {
      await axios.post(`${BASE_URL}/certificates/request`, {
  Request_no: requestNo,
  IDNumber: userID,
  certificate_type: formData.certificate_type,
  porpuse: formData.porpuse,
  Family_memberID: formData.Family_memberID || null, // ✅ now it's the name string
});

      alert(`✅ Certificate request submitted! Request No: ${requestNo}`);
      onAdded();
      onClose();

      setFormData({
        certificate_type: "",
        porpuse: "",
        Family_memberID: "",
      });
    } catch (err) {
      console.error("Error submitting request:", err);
      alert("❌ Failed to submit certificate request.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={modalRef}>
        {/* Header with icon */}
        <div className="modal-header">
          <FaFileAlt size={24} style={{ marginRight: "10px" }} />
          <h2 style={{ flex: 1, margin: 0 }}>Request Certificate</h2>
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
              <label>ID Number:</label>
              <input type="text" value={userID} disabled />
            </div>

            <div>
              <label>Certificate Type:</label>
              <select
                name="certificate_type"
                value={formData.certificate_type}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Certificate Type --</option>
                <option value="attestation">Attestation</option>
                <option value="indigency">Indigency</option>
                <option value="certificate">Certificate</option>
              </select>
            </div>

            <div>
              <label>Purpose:</label>
              <input
                type="text"
                name="porpuse"
                placeholder="Purpose"
                value={formData.porpuse}
                onChange={handleChange}
                required
              />
            </div>

            <div>
  <label>Family Member (Optional):</label>
  <select
    name="Family_memberID"
    value={formData.Family_memberID}
    onChange={handleChange}
  >
    <option value="">-- Select Family Member --</option>
    {familyMembers.map((fm) => (
      <option key={fm.IDNumber} value={fm.name}>
        {fm.name} ({fm.relation})
      </option>
    ))}
  </select>
</div>

          </div>

          {/* Submit Button */}
          <div className="submit-container">
            <button type="submit" className="submit-btn">
              <FaCheck style={{ marginRight: "6px" }} />
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CertRequestModal;
