import React, { useRef } from "react";
import { FaUsers, FaTimes, FaPrint } from "react-icons/fa";
import "../styles/pages.css"; // reuse same styles
import { BASE_URL } from "../config";

const MembersModal = ({ isOpen, onClose, head, spouse, members }) => {
  const printRef = useRef();

  if (!isOpen) return null;

  const handlePrint = () => {
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload(); // restore React app
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={printRef}>
        {/* Header */}
        <div className="modal-header">
          <FaUsers size={24} style={{ marginRight: "10px" }} />
          <h2 style={{ flex: 1, margin: 0 }}>Family Members</h2>
          <FaPrint
            size={20}
            style={{ cursor: "pointer", marginRight: "10px" }}
            onClick={handlePrint}
            title="Print"
          />
          <FaTimes size={20} className="close-icon" onClick={onClose} title="Close" />
        </div>

        {/* Head & Spouse Info */}
        <div className="form-grid" style={{ marginBottom: "15px" }}>
          <div>
            <label>Head:</label>
            <input type="text" value={head || "N/A"} readOnly />
          </div>
          <div>
            <label>Spouse:</label>
            <input type="text" value={spouse || "N/A"} readOnly />
          </div>
        </div>

        {/* Members Table */}
        <div style={{ overflowX: "auto" }}>
          <table className="styled-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Relation</th>
              </tr>
            </thead>
            <tbody>
              {members.length ? (
                members.map((m) => (
                  <tr key={m.account_id}>
                    <td>{m.name}</td>
                    <td>{m.relation}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={2} style={{ textAlign: "center" }}>
                    No members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MembersModal;
