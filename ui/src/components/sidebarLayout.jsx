import { useState, useEffect } from "react";
import Sidebar from "./sidebar";
import axios from "axios";
import { BASE_URL } from "../config";

const SidebarLayout = ({ children }) => {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/certreq`);
        setCerts(res.data);
      } catch (err) {
        console.error("Failed to fetch certificate requests", err);
      }
    };

    fetchCerts();
    const interval = setInterval(fetchCerts, 5000);
    return () => clearInterval(interval);
  }, []);

  const notGeneratedCount = certs.filter((row) => !row.file_path).length;

  return (
    <div className="layout-container">
      <Sidebar notGeneratedCount={notGeneratedCount} />
      <div className="main-content">
        {children} {/* Will render CertUser or any page */}
      </div>
    </div>
  );
};

export default SidebarLayout;
