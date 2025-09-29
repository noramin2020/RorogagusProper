import React, { useState, useCallback, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../styles/Cert.css";
import logo2 from "../assets/logo.png";
import logo1 from "../assets/logo1.png";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import axios from "axios";
import QRCode from "react-qr-code";
import signature from "../assets/sign.png"; 
import { BASE_URL } from "../config";
import CryptoJS from "crypto-js";

const CertRev = () => {
  const officialId = localStorage.getItem("IDNumber"); 
  const [officialName, setOfficialName] = useState("");
  const [officialRole, setOfficialRole] = useState("");
  const ref = useRef(null);
  const { requestNo } = useParams();

  const [certificateData, setCertificateData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedMember, setSelectedMember] = useState("");
  

  const encryptData = (text, key) => {
    return CryptoJS.AES.encrypt(text, key).toString();
  };

  // Date & expiration (3 months)
  const [date] = useState(() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  });

  const expiration = new Date(date);
  expiration.setMonth(expiration.getMonth() + 3); // ✅ now 3 months validity

  const formattedDate = date.toLocaleDateString("en-US", { 
    year: "numeric", month: "long", day: "numeric" 
  });
  const formattedExpiration = expiration.toISOString().split("T")[0];

  const certificateTitles = {
    indigency: "Certificate of Indigency",
    attestation: "Certificate of Attestation",
    certificate: "Certificate of Residency",
    others: "Certificate of Residency"
  };

  // Fetch certificate info
  useEffect(() => {
    if (!requestNo) return;
    setLoading(true);
    axios.get(`${BASE_URL}/certreq/${requestNo}`)
      .then((res) => {
        const data = res.data;
        if (!data) {
          setCertificateData(null);
          return;
        }
        setCertificateData(data);
        setSelectedMember(data.Family_memberID || "");
      })
      .catch((err) => {
        console.error("Error fetching certificate info:", err);
        setCertificateData(null);
      })
      .finally(() => setLoading(false));
  }, [requestNo]);

  

  // Helpers
  const getFullName = () => {
    if (!certificateData) return "";
    const { first_name, middle_name, last_name, extension } = certificateData;
    return `${last_name}${extension ? `, ${extension}` : ""} ${first_name} ${middle_name}`.trim();
  };
  const getFMI = () => certificateData?.fmi?.toLocaleString("en-PH") || "0";
  const getOccupation = () => certificateData?.occupation || "unemployed";
  const getAge = () => certificateData?.Age || "N/A";
  const getPlaceOfWork = () => certificateData?.Placeofwork || "ROROGAGUS PROPER, MARAWI CITY, LANAO DEL SUR";
  const getOffice = () => certificateData?.Office || "";
  const getPurpose = () => certificateData?.porpuse || "";
  const getZoneNo = () => certificateData?.ZoneNo || "";
   const getReligion = () => certificateData?.religion || "";
    const getNationality = () => certificateData?.nationality || "";

  // PDF & DB update
  const generateAndUpdatePDF = useCallback(async () => {
    if (!ref.current || !certificateData) return;
    try {
      const canvas = await html2canvas(ref.current, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("portrait", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

      const pdfBlob = pdf.output("blob");
      const fileName = `${certificateData.certificate_type.toUpperCase()}_Certificate.pdf`;

      const formData = new FormData();
      formData.append("Request_no", certificateData.Request_no);
      formData.append("file", pdfBlob, fileName);
      formData.append("Official_ID", officialId);
      formData.append("Expiration", formattedExpiration);
      formData.append("uploaded_at", new Date().toISOString());

      await axios.put(`${BASE_URL}/certificates/update`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Certificate updated successfully!");
    } catch (err) {
      console.error("Error generating/updating PDF:", err);
      alert("Failed to generate or update certificate.");
    }
  }, [certificateData, officialId, formattedExpiration]);

  // Fetch official info
  useEffect(() => {
    if (!officialId) return;

    axios.get(`${BASE_URL}/user/${officialId}`)
      .then((res) => {
        const data = res.data[0]; 
        if (data) {
          const { first_name, middle_name, last_name, extension, Position } = data;
          const fullName = `${first_name || ""} ${middle_name || ""} ${last_name || ""} ${extension || ""}`
            .replace(/\s+/g, " ")
            .trim();

          setOfficialName(fullName);
          setOfficialRole(Position || "Barangay Official");
        }
      })
      .catch((err) => {
        console.error("Error fetching official info:", err);
        setOfficialName("Unknown Official");
        setOfficialRole("Barangay Official");
      });
  }, [officialId]);

  // Certificate content
  const certificateContent = {
    indigency: {
      h2: (
        <>
          This is to CERTIFY that MS/MR. <strong>{getFullName()}</strong>,{" "}
          <strong>{getAge()}</strong> years old, <strong>{getNationality()}</strong>, is a bonafide resident at <strong>Purok-{getZoneNo()}</strong>, 
          ROROGAGUS PROPER, MARAWI CITY, LANAO DEL SUR, is currently a <strong>{getOccupation()}</strong> at 
          <strong>{getOffice()}</strong>, <strong>{getPlaceOfWork()}</strong>, earning a monthly income of Php <strong>{getFMI()}</strong>.
        </>
      ),
      h3: (
        <>
          Further certifies that he/she belongs to an indigent family which has proven to be below the poverty line. 
          This certification is issued upon request for availing <strong>{getPurpose()}</strong>, 
          and for whatever legal matters it may serve best.
        </>
      ),
          h4: (
      <>

      </>
    ),
    },
    attestation: {
      h2: (
        <>
          This is to CERTIFY that MS/MR. <strong>{getFullName()}</strong>, <strong>{getAge()}</strong> years old, <strong>{getNationality()}</strong>, 
          residing at ROROGAGUS PROPER, MARAWI CITY, LANAO DEL SUR, is currently a <strong>{getOccupation()}</strong> at {" "}
         <strong>{getOffice()}</strong>, <strong>{getPlaceOfWork()}</strong>, earning a monthly income of Php <strong>{getFMI()}</strong>.
        </>
      ),
      h3: (
        // <>
        //   Following a thorough assessment of the client's socio-economic profile conducted by the undersigned Barangay Official, 
        //   it has been determined that <strong>{getFullName()}</strong> is an individual with income below the minimum wage 
        //   and is facing significant financial challenges. This certification is issued for <strong>{getPurpose()}</strong>.
        // </>
         <>
        Following a thorough assessment and validation of the client's socio-economic
        profile conducted by the undersigned Barangay Official, it has been determined
        that <strong>{getFullName()}</strong> is an individual receiving income below the
        statutory minimum wage and is facing significant financial challenges due to
        inflation and the rising prices of goods and services. The above-mentioned income
        remains insufficient to meet unforeseen expenses for  <strong>{getPurpose()}</strong>,
        on top of the family's monthly household expenses amounting to Php{" "}
        <strong>{getFMI()}</strong>, thus further straining their limited financial
        resources.
      </>
      ),
      h4: <>Patient Name: <strong>{selectedMember}</strong></>,
      h5: <>This certification is issued upon request of the above-named person for whatever legal purpose it may serve.</>,
      h6: <>I declare under pain of criminal liability that all the information provided
        herein is <strong>TRUE, CORRECT, VALID, and COMPLETE</strong> pursuant to
        existing laws, rules, and regulations of the Republic of the Philippines.</>
    },
    certificate: {
      h2: (
        <>
          This is to CERTIFY that MS/MR. <strong>{getFullName()}</strong>, <strong>{getAge()}</strong> years old, <strong>{getNationality()}</strong>,
          is a bonafide resident at <strong>Purok-{getZoneNo()}</strong>, ROROGAGUS PROPER, MARAWI CITY, LANAO DEL SUR, 
          is currently a <strong>{getOccupation()}</strong> at <strong>{getOffice()}</strong>, <strong>{getPlaceOfWork()}</strong>, earning a monthly income of Php <strong>{getFMI()}</strong>.
        </>
      ),
      h3: (
      <>
       This is to certify further that the above-named applicant has a good moral character and no derogatory record or any complaints filed againts him as far as this office concern.
      </>
    ),
      h4: (
      <>
       This Certification is issued upon request for availing <strong>{getPurpose()}</strong>,
       and for whatever legal matters it may serve best.
      </>
    ),
    },
    others: {
      h2: <>This is to CERTIFY that <strong>{getFullName()}</strong> is a resident of this Barangay.</>,
      h3: <>The above-named person is recognized as a community member.</>,
      h4: <>This certificate is issued upon the request of the person for <strong>{certificateData?.purpose}</strong>.</>
    }
  };

  if (loading) return <p>Loading...</p>;

  // QR Code with 3-month expiration
  const encryptedQRCodeValue = encryptData(
    `Certification: ${certificateData?.certificate_type?.toUpperCase()}
    Transaction No: ${certificateData?.Request_no}
    Purpose: ${getPurpose()}
    Date: ${formattedDate}
    Expiration: ${formattedExpiration}   // ✅ shows 3 months ahead
    Account ID: ${certificateData?.IDNumber}
    Certificate Holder: ${getFullName()}
    Family Member: ${selectedMember || "N/A"}`,
    String(certificateData?.IDNumber)
  );

  const qrCodeURL = `http://10.0.22.19:5173/CertVerification?data=${encodeURIComponent(
    encryptedQRCodeValue
  )}&id=${certificateData?.IDNumber}`;

  return (
    <div className="cert-wrapper">

        

      <div className="container" ref={ref}>
        {!certificateData ? (
          <p>Invalid or missing request number.</p>
        ) : (
          <div className={`content ${certificateData.certificate_type}-cert`}>
            <div className="header">
              <div className="logo1"><img src={logo1} alt="logo1" /></div>
              <div className="header-content">
                <h1>Republic of the Philippines</h1>
                <h2>Bangsamoro Autonomous Region in Muslim Mindanao</h2>
                <h3>Province of Lanao Del Sur</h3>
                <h4>Islamic City of Marawi</h4>
                <h5>ROROGAGUS PROPER</h5>
                <div className="typecert"><h6>Office of the Barangay Chairman</h6></div>
                <p>
                  <strong>
                    {certificateData?.Request_no}
                  </strong>
                </p>
                <div className="certificatio">
                  <h1>{certificateTitles[certificateData.certificate_type]}</h1>
                </div>
              </div>
              <div className="logo2"><img src={logo2} alt="logo2" /></div>
            </div>

            <h1>TO WHOM IT MAY CONCERN;</h1>

            <h2>{certificateContent[certificateData.certificate_type]?.h2}</h2>
            <h3>{certificateContent[certificateData.certificate_type]?.h3}</h3>
            <h4>{certificateContent[certificateData.certificate_type]?.h4}</h4>
            <h5>{certificateContent[certificateData.certificate_type]?.h5}</h5>
           

            <h6>
              Issued on this <strong>{formattedDate}</strong>, at Barangay Rorogagus Proper, Marawi City, Lanao Del Sur, 9700
            </h6>
            <div className={`${certificateData.certificate_type}-chairman`}>
              <img src={signature} alt="Official Signature" className="signature" />
              <h1>Digitally for Signed: {officialName}, brgy. {officialRole}{" "}
                {new Date(date).toLocaleDateString("en-US", {
                  year: "2-digit",
                  month: "2-digit",
                  day: "2-digit",
                }).replace(/\//g, "-")}
              </h1>
              <h2>Hon. MUHAMMADMACOD S. MANGODATO JR.</h2>
              <h3>Barangay Chairman</h3>
            </div>
             <h6>{certificateContent[certificateData.certificate_type]?.h6}</h6>
   {certificateData?.certificate_type === "attestation" && (
  <div className={`${certificateData.certificate_type}-Requestee`}>
    <h2>
      {certificateData.first_name}{" "}
      {certificateData.middle_name}{" "}
      {certificateData.last_name}{" "}
      {certificateData.extension || ""}
    </h2>
    <h3>Signature over printed name</h3>
  </div>
)}


            <div className={`${certificateData.certificate_type}-qrcode`}>
              <QRCode value={qrCodeURL} size={150} fgColor="#000000ff" bgColor="#ffffff" />
              <h4>accept if QR-code is Authenticated</h4>
              <h5>Expires on: <strong>{formattedExpiration}</strong></h5>
            </div>
          </div>
        )}
      </div>
      <button className="download-btn" onClick={generateAndUpdatePDF}>
          <i className="fas fa-file-pdf"></i> Generate & Update PDF
        </button>
    </div>
  );
};

export default CertRev;
