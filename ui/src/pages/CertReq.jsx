import React, { useState, useEffect } from "react";
import axios from "axios";
import CertRequestModal from "../Modal/CertRequestModal";
import { FaPlus, FaFileDownload, FaFileSignature } from "react-icons/fa";
import "../styles/pages.css";
import { BASE_URL } from "../config";

function CertReq({ isSidebarOpen }) {
  const [certs, setCerts] = useState([]);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [userRecord, setUserRecord] = useState(null);
  const [hasNewCert, setHasNewCert] = useState(false); // ✅ Notification badge state

  const IDNumber = localStorage.getItem("IDNumber");

  // Fetch user record
  useEffect(() => {
    const fetchUserRecord = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/name/${IDNumber}`);
        if (res.data && res.data.length > 0) {
          setUserRecord(res.data[0]);
        }
      } catch (err) {
        console.error("Failed to fetch user record:", err);
      }
    };

    if (IDNumber) fetchUserRecord();
  }, [IDNumber]);

  // Fetch certificate requests
  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/certrequest/${IDNumber}`);
        const sortedCerts = (res.data || []).sort(
          (a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at)
        );
        setCerts(sortedCerts);

        // ✅ Check if any new cert is available for download
        const hasAvailable = sortedCerts.some(
          (row) =>
            row.file_path &&
            row.file_name &&
            new Date() <= new Date(row.Expiration) &&
            row.NoDl > 0
        );
        setHasNewCert(hasAvailable);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch certificate requests.");
      }
    };

    fetchCerts();
    const interval = setInterval(fetchCerts, 5000);
    return () => clearInterval(interval);
  }, [IDNumber]);

  const handleDownload = async (row) => {
  if (userRecord?.record === 1) {
    alert(`You have a pending record: ${userRecord.RecordNAme}`);
    return;
  }

  const today = new Date();
  const expirationDate = new Date(row.Expiration);

  if (today > expirationDate) {
    alert("Document expired.");
    return;
  }

  if (row.NoDl <= 0) {
    alert("Download limit reached. Please request the document again.");
    return;
  }

  try {
    // Decrement NoDl in backend
    await axios.put(`${BASE_URL}/certificates/decrement/${row.Request_no}`);

    // ✅ Fetch file as blob
    const response = await axios.get(`${BASE_URL}/${row.file_path.replace(/\\/g, "/")}`, {
      responseType: "blob",
    });

    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);

    // Create temporary link
    const link = document.createElement("a");
    link.href = url;
    link.download = row.file_name; // filename
    document.body.appendChild(link);
    link.click();

    // Clean up
    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);

    // Update frontend state
    setCerts((prev) =>
      prev.map((r) =>
        r.Request_no === row.Request_no ? { ...r, NoDl: r.NoDl - 1 } : r
      )
    );

    // Update badge
    setHasNewCert(
      certs.some(
        (r) =>
          r.Request_no !== row.Request_no &&
          r.file_path &&
          r.file_name &&
          new Date() <= new Date(r.Expiration) &&
          r.NoDl > 0
      )
    );
  } catch (err) {
    console.error(err);
    alert("Failed to download certificate.");
  }
};


  return (
    <div
      className={`records-container ${
        isSidebarOpen ? "sidebar-open" : "sidebar-closed"
      }`}
    >
      <h2>
        Certificate Requests{" "}
        {hasNewCert && <span className="notif-badge">●</span>}
      </h2>

      <button onClick={() => setRequestModalOpen(true)} className="add-btn">
        <FaPlus style={{ marginRight: "5px" }} /> Request Certificate
      </button>

      <table className="records-table">
        <thead>
          <tr>
            <th>Request No</th>
            <th>Type-Purpose</th>
            <th>Date Request</th>
            <th>Expiration</th>
            <th>Document</th>
          </tr>
        </thead>
        <tbody>
          {certs
            .filter((row) => {
              const today = new Date();
              const expiration = new Date(row.Expiration);

              return (
                !row.file_path ||
                !row.file_name ||
                (today <= expiration && row.NoDl > 0)
              );
            })
            .map((row) => {
              const last5 = row.Request_no.slice(-5);

              const dateObj = new Date(row.uploaded_at);
              const formattedDate = `${String(dateObj.getDate()).padStart(
                2,
                "0"
              )}/${String(dateObj.getMonth() + 1).padStart(2, "0")}/${String(
                dateObj.getFullYear()
              ).slice(-2)}`;

              const expiration = new Date(row.Expiration);
              const expirationDisplay = `${String(expiration.getDate()).padStart(
                2,
                "0"
              )}/${String(expiration.getMonth() + 1).padStart(2, "0")}/${String(
                expiration.getFullYear()
              ).slice(-2)}`;

              return (
                <tr key={row.id}>
                  <td>{last5}</td>
                  <td>
                    {row.certificate_type}-{row.porpuse}
                  </td>
                  <td>{formattedDate}</td>
                  <td>
                    {row.NoDl}-{expirationDisplay}
                  </td>
                  <td>
                    {row.file_path && row.file_name ? (
                      <button onClick={() => handleDownload(row)}>
                        <FaFileDownload />
                      </button>
                    ) : (
                      <FaFileSignature />
                    )}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>

      <CertRequestModal
        isOpen={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        onAdded={() => setHasNewCert(true)} // ✅ show badge when new request added
      />
    </div>
  );
}

export default CertReq;
