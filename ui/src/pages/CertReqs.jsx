import React, { useState, useEffect } from "react";
import axios from "axios";
import CertRequestModal from "../Modal/CertRequestModal";
import { FaPlus, FaFileDownload, FaFileSignature,FaAngleRight, FaAngleLeft  } from "react-icons/fa";
import "../styles/pages.css";
import { BASE_URL } from "../config";
import { useNavigate } from "react-router-dom";

function CertReqs({ isSidebarOpen }) {
  const [certs, setCerts] = useState([]);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [filterNotGenerated, setFilterNotGenerated] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const navigate = useNavigate();

  // Fetch certificate requests
  const fetchCerts = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/certreq`);
      // Sort descending by uploaded_at (last added first)
      const sorted = res.data.sort((a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at));
      setCerts(sorted);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch certificate requests.");
    }
  };

  useEffect(() => {
    fetchCerts();
    const interval = setInterval(fetchCerts, 5000);
    return () => clearInterval(interval);
  }, []);

  // Filter + search
  const filteredCerts = certs.filter((row) => {
    if (filterNotGenerated && row.file_path) return false;

    const nameMatch =
      row.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.last_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const purposeMatch = row.porpuse?.toLowerCase().includes(searchTerm.toLowerCase());

    return searchTerm ? nameMatch || purposeMatch : true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCerts.length / itemsPerPage);
  const paginatedCerts = filteredCerts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className={`records-container ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <h2>Certificate Requests</h2>

      {/* Filter + Search */}
      <div className="controls">
        {/* <button
          className={`filter-btn ${filterNotGenerated ? "active" : ""}`}
          onClick={() => setFilterNotGenerated((prev) => !prev)}
        >
          {filterNotGenerated ? "Un-Generated" : "All Requests"}
        </button> */}

        <input
          type="text"
          placeholder="Search by name or purpose..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-box"
        />
      </div>
{/* 
      <button onClick={() => setRequestModalOpen(true)} className="add-btn">
        <FaPlus style={{ marginRight: "5px" }} /> Request Certificate
      </button> */}

      <table className="records-table">
        <thead>
          <tr>
            <th>Request No</th>
            <th>Type</th>
            <th>Purpose</th>
            <th>Date Request</th>
            <th>
              <div className="controls"><button
          className={`filter-btn ${filterNotGenerated ? "active" : ""}`}
          onClick={() => setFilterNotGenerated((prev) => !prev)}
        >
          {filterNotGenerated ? "Cert" : "Cert"}
        </button></div></th>
          </tr>
        </thead>
        <tbody>
          {paginatedCerts.map((row) => (
            <tr key={row.id}>


              <td>{row.Request_no}</td>
              <td>{row.certificate_type}</td>
              <td>{row.porpuse}</td>
              <td>{new Date(row.uploaded_at).toLocaleDateString()}</td>
              <td>
                {row.file_path ? (
                  <a
                    href={`${BASE_URL}/${row.file_path.replace(/\\/g, "/")}`}
                    download={row.file_name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaFileDownload />
                  </a>
                ) : (
                  <button
                    className="generate-btn"
                    onClick={() => navigate(`/certrev/${row.Request_no}`)}
                  >
                    <FaFileSignature />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="pagination">
        <button onClick={handlePrevPage} disabled={currentPage === 1}>
          <FaAngleLeft />
        </button>
        <span>
     {currentPage} of {totalPages}
        </span>
        <button onClick={handleNextPage} disabled={currentPage === totalPages}>
          <FaAngleRight />
        </button>
      </div>

      <CertRequestModal
        isOpen={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        onAdded={fetchCerts}
      />
    </div>
  );
}

export default CertReqs;
