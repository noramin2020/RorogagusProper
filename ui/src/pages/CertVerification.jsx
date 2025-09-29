import React from "react";
import { useSearchParams } from "react-router-dom";
import "../styles/CertV.css";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo.png";
import CryptoJS from "crypto-js";
import { BASE_URL } from "../config";

const CertVerification = () => {
  const [searchParams] = useSearchParams();

  const qrData = searchParams.get("data");
  const qrId = searchParams.get("id");

  // If missing query params
  if (!qrData || !qrId) {
    return (
      <div className="qr-cert-container">
        <div className="qr-cert-verified error">
          ❌ Please open a valid QR verification link.
        </div>
      </div>
    );
  }

  // Try decrypting QR data
  let decrypted = "";
  try {
    const bytes = CryptoJS.AES.decrypt(qrData, qrId);
    decrypted = bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    decrypted = "";
  }

  // Parse decrypted text into object
  const parsed = {};
  if (decrypted) {
    decrypted.split("\n").forEach((line) => {
      const [key, ...rest] = line.split(":");
      if (key && rest.length) {
        parsed[key.trim()] = rest.join(":").trim();
      }
    });
  }

  // Expiration check
  const isExpired =
    parsed["Expiration"] && new Date(parsed["Expiration"]) < new Date();

  return (
    <div className="content-cert">
      {/* Header */}
      <div className="header">
        <div className="logo1">
          <img src={logo1} alt="Barangay Logo Left" />
        </div>

        <div className="header-content">
          <h1>Republic of the Philippines</h1>
          <h2>Bangsamoro Autonomous Region in Muslim Mindanao</h2>
          <h3>Province of Lanao Del Sur</h3>
          <h4>Islamic City of Marawi</h4>
          <h5>ROROGAGUS Proper</h5>

          <div className="qr-cert-type">
            <h1>Office of the Barangay Chairman</h1>
          </div>
          <div className="qr-cert-title">
            <h1>Document Verification</h1>
          </div>
        </div>

        <div className="qr-cert-logo2">
          <img src={logo2} alt="Barangay Logo Right" />
        </div>
      </div>

      {/* Verification Status */}
      <div
        className={`qr-cert-verified ${
          isExpired ? "expired" : decrypted ? "valid" : "error"
        }`}
      >
        {!decrypted
          ? "❌ Failed to decrypt or invalid QR data"
          : isExpired
          ? "❌ EXPIRED CERTIFICATE"
          : "✅ VERIFIED BARANGAY CERTIFICATE"}
      </div>

      {/* Certificate Content */}
      {decrypted && (
        <>

          <div className="qr-cert-fields">
            <div className="qr-cert-field">
              <label>Certificate Type</label>
              <p>{parsed["Certification"] || "N/A"}</p>
            </div>
            <div className="qr-cert-field">
              <label>Transaction No.</label>
              <p>{parsed["Transaction No"] || "N/A"}</p>
            </div>
            <div className="qr-cert-field">
              <label>Purpose</label>
              <p>{parsed["Purpose"] || "N/A"}</p>
            </div>
            <div className="qr-cert-field">
              <label>Issued Date</label>
              <p>{parsed["Date"] || "N/A"}</p>
            </div>
            <div className="qr-cert-field">
              <label>Expiration Date</label>
              <p className={isExpired ? "expired-text" : "valid-text"}>
                {parsed["Expiration"] || "N/A"}
              </p>
              {isExpired && (
                <p className="expired-text">❌ This certificate is expired</p>
              )}
            </div>
            <div className="qr-cert-field">
              <label>Account ID</label>
              <p>{parsed["Account ID"] || qrId}</p>
            </div>
            <div className="qr-cert-field">
              <label>Certificate Holder</label>
              <p>{parsed["Certificate Holder"] || "N/A"}</p>
            </div>
            <div className="qr-cert-field">
              <label>Family Member</label>
              <p>{parsed["Family Member"] || "N/A"}</p>
            </div>
            <div className="qr-cert-footer">
        <a href="#">Terms of Use</a> | <a href="#">Data Privacy Notice</a>
        <br />
        © {new Date().getFullYear()} All Rights Reserved.
      </div>
          </div>
  
        </>
      )}
    </div>
  );
};

export default CertVerification;
