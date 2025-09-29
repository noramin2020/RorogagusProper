import React, { useState, useEffect } from "react";
import NameForm from "./NameFormModal"; // adjust path if needed
import "../styles/pages.css";

function AddNameModal({ isOpen, onClose, onAdded }) {
  const [refreshKey, setRefreshKey] = useState(0); // to reset the form

  if (!isOpen) return null;

  const handleAdded = () => {
    onAdded();          // refresh the parent table
    setRefreshKey((k) => k + 1); // reset form
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add Name</h2>
        <NameForm key={refreshKey} onSuccess={handleAdded} />
        <button className="cancel-button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AddNameModal;
