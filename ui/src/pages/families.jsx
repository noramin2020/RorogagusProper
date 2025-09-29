import React, { useState, useEffect } from "react";
import axios from "axios";
import MembersModal from "../Modal/MembersModal";
import AddMemberModal from "../Modal/AddMemberModal";
import AddFamilyModal from "../Modal/AddFamilyModal";
import { FaPlus, FaEdit, FaTrash, FaUsers, FaUserPlus } from "react-icons/fa"; 
import "../styles/pages.css";
import { BASE_URL } from "../config";

function Families({ isSidebarOpen }) {
  const [families, setFamilies] = useState([]);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [membersData, setMembersData] = useState({ head: "N/A", spouse: "N/A", members: [] });

  const [addMemberModalOpen, setAddMemberModalOpen] = useState(false);
  const [selectedFamilyId, setSelectedFamilyId] = useState(null);

  const [familyModalOpen, setFamilyModalOpen] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState(null); // for edit

  useEffect(() => {
    fetchFamilies();
  }, []);

  const fetchFamilies = async () => {
    try {
      const res = await axios.get(`${ BASE_URL }/families`);
      setFamilies(res.data);
    } catch {
      alert("Failed to fetch families");
    }
  };

  const handleAddFamily = () => {
    setSelectedFamily(null);
    setFamilyModalOpen(true);
  };

  const handleEditFamily = (fam) => {
    setSelectedFamily(fam);
    setFamilyModalOpen(true);
  };

  const handleViewMembers = async (family) => {
    try {
      const res = await axios.get(`${ BASE_URL }/family_membersfull/${family.id}`);
      setMembersData({ head: family.head_name, spouse: family.spouse_name, members: res.data });
      setViewModalOpen(true);
    } catch {
      alert("Failed to fetch members");
    }
  };

  const handleOpenAddMember = (familyId) => {
    setSelectedFamilyId(familyId);
   setAddMemberModalOpen(true);
  }; 

  const handleDeleteFamily = async (id) => {
    if (!window.confirm("Are you sure you want to delete this family?")) return;
    try {
      await axios.delete(`${ BASE_URL }/families/delete/${id}`);
      fetchFamilies();
    } catch {
      alert("Failed to delete family");
    }
  };

  return (
    <div className={`records-container ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <h2>Families Records</h2>

      {/* ✅ Add Family button with icon */}
      <button onClick={handleAddFamily} className="add-btn">
        <FaPlus style={{ marginRight: "5px" }} />
        Add Family
      </button>

      <table className="records-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Family Name</th>
            <th>Head</th>
            <th>Spouse</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {families.map((fam) => (
            <tr key={fam.id}>
              <td>{fam.id}</td>
              <td>{fam.family_name}</td>
              <td>{fam.head_name}</td>
              <td>{fam.spouse_name}</td>
              <td>
                {/* ✅ Action buttons with icons */}
                <button onClick={() => handleEditFamily(fam)} className="edit-btn">
                  <FaEdit />
                </button>{" "}
                <button onClick={() => handleDeleteFamily(fam.id)} className="delete-btn">
                  <FaTrash />
                </button>{" "}
                <button onClick={() => handleViewMembers(fam)} className="view-btn">
                  <FaUsers />
                </button>{" "}
                <button onClick={() => handleOpenAddMember(fam.id)} className="add-member-btn">
                  <FaUserPlus />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Family Add/Edit Modal */}
      <AddFamilyModal
        isOpen={familyModalOpen}
        onClose={() => setFamilyModalOpen(false)}
        familyData={selectedFamily}
        refreshFamilies={fetchFamilies}
      />

      <MembersModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        head={membersData.head}
        spouse={membersData.spouse}
        members={membersData.members}
      />

      <AddMemberModal
        isOpen={addMemberModalOpen}
        onClose={() => setAddMemberModalOpen(false)}
        familyId={selectedFamilyId}
        refreshMembers={() =>
          handleViewMembers({ id: selectedFamilyId, head_name: "", spouse_name: "" })
        }
      />
    </div>
  );
}

export default Families;
