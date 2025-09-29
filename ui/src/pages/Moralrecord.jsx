import React, { useState, useEffect } from "react";
import axios from "axios";
import NameFormModal from "../Modal/MoralModal";
import UpdateModalForm from "../Modal/UpdateUserModalForm";
import "../styles/pages.css";
import { FaBookMedical } from "react-icons/fa";
import { BASE_URL } from "../config";

function Moralrecord({ isSidebarOpen }) {
  const [names, setNames] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchNames();
  }, []);

  const fetchNames = async () => {
    try {
      const res = await axios.get(`${ BASE_URL }/moral`);
      setNames(res.data);
    } catch {
      alert("Failed to fetch names.");
    }
  };

  const handleAdd = () => {
    setSelectedUser(null);
    setModalOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  return (
    <div className={`records-container ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <h2>Moral Records</h2>
      
      <table className="records-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Deregatory Record</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {names.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.first_name} {row.middle_name} {row.last_name},{row.extension}</td>
              <td>{row.record}-{row.RecordNAme}</td>
              <td>
                <button onClick={() => handleEdit(row)} className="add-record">
                  <FaBookMedical />
                </button>
                
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <NameFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdded={fetchNames}
        userData={selectedUser}
      />
    </div>
  );
}

export default Moralrecord;
