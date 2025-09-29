import React, { useState, useEffect } from "react";
import axios from "axios";
import NameFormModal from "../Modal/NameFormModal";
import LoginFormModal from "../Modal/LoginFormModal"; // ✅ import new modal
import { FaPlus, FaEdit } from "react-icons/fa";
import "../styles/pages.css";
import { BASE_URL } from "../config";

function NameRecordsPage({ isSidebarOpen }) {
  const [names, setNames] = useState([]);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [nameModalOpen, setNameModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [pendingIDNumber, setPendingIDNumber] = useState(null); // ✅ stores IDNumber from login modal

  useEffect(() => {
    fetchNames();
  }, []);

  const fetchNames = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/name`);
      setNames(res.data);
    } catch {
      alert("Failed to fetch names.");
    }
  };

  const handleAdd = () => {
    setSelectedUser(null);
    setLoginModalOpen(true); // ✅ start with Login modal
  };

  const handleLoginCreated = (IDNumber) => {
    setPendingIDNumber(IDNumber); // ✅ save IDNumber
    setNameModalOpen(true); // ✅ open Name modal next
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setNameModalOpen(true);
  };

  return (
    <div className={`records-container ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <h2>Name Records</h2>

      {/* Add Button */}
      <button onClick={handleAdd} className="add-btn">
        <FaPlus style={{ marginRight: "5px" }} /> Add Name
      </button>

      <table className="records-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Position</th>
            <th>House-Zone</th>
            <th>Resident Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {names.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.first_name} {row.middle_name} {row.last_name}, {row.extension}</td>
              <td>{row.Position}</td>
              <td>{row.HouseNo}-{row.ZoneNo}</td>
              <td>{row.ResidentType}</td>
              <td>
                <button onClick={() => handleEdit(row)} className="edit-btn">
                  <FaEdit className="btn-icon" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Step 1: Login Modal */}
      <LoginFormModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onCreated={handleLoginCreated}
      />

      {/* ✅ Step 2: Name Modal (prefilled IDNumber) */}
      <NameFormModal
        isOpen={nameModalOpen}
        onClose={() => setNameModalOpen(false)}
        onAdded={fetchNames}
        userData={selectedUser ? selectedUser : { IDNumber: pendingIDNumber }} // ✅ pass IDNumber
      />
    </div>
  );
}

export default NameRecordsPage;
