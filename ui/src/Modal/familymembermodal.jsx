// // src/Modal/familymembermodal.jsx
// import React, { useState, useEffect } from "react";
// import { FaUsers, FaTimes } from "react-icons/fa";
// import "../styles/modal.css"; // reuse your modal styling

// function FamilyMemberModal({ isOpen, onClose, onAdd, initialData }) {
//   const [formData, setFormData] = useState({
//     account_id: "",
//     relation: "",
//   });

//   useEffect(() => {
//     if (initialData) {
//       setFormData({
//         account_id: initialData.account_id || "",
//         relation: initialData.relation || "",
//       });
//     } else {
//       setFormData({
//         account_id: "",
//         relation: "",
//       });
//     }
//   }, [initialData, isOpen]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onAdd(formData);
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         {/* Header with family icon and close icon */}
//         <div className="modal-header">
//           <FaUsers size={30} style={{ marginRight: "10px", color: "#05038d" }} />
//           <h2>{initialData ? "Update Family Member" : "Add Family Member"}</h2>
//           <FaTimes
//             size={24}
//             className="close-icon"
//             style={{ cursor: "pointer", position: "absolute", right: "10px", top: "10px" }}
//             onClick={onClose}
//           />
//         </div>

//         <form onSubmit={handleSubmit} className="form-container">
//           <div className="form-group">
//             <label htmlFor="account_id">Account ID</label>
//             <input
//               type="text"
//               id="account_id"
//               name="account_id"
//               value={formData.account_id}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="relation">Relation</label>
//             <select
//               id="relation"
//               name="relation"
//               value={formData.relation}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select relation</option>
//               <option value="Head">Head</option>
//               <option value="Spouse">Spouse</option>
//               <option value="Child">Child</option>
//               <option value="Parent">Parent</option>
//               <option value="Sibling">Sibling</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//           <div className="modal-actions">
//             <button type="submit" className="btn-submit">
//               {initialData ? "Update" : "Add"}
//             </button>
//             <button type="button" className="btn-cancel" onClick={onClose}>
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default FamilyMemberModal;
