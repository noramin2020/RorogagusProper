import React, { useState, useCallback, useRef, useEffect } from "react";
import "../styles/Cert.css";
import logo2 from "../assets/logo.png";
import logo1 from "../assets/logo1.png";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import axios from "axios";
import QRCode from "react-qr-code";
import CryptoJS from "crypto-js";
import signature from "../assets/sign.png"; 
import { BASE_URL } from "../config";


const Cert = () => {
  const ref = useRef(null);

  // Certificate holder
  const [account_id, setAccountId] = useState(localStorage.getItem("IDNumber") || "");
  const [typedId, setTypedId] = useState(account_id);
  const [first_name, setFirstName] = useState("");
  const [middle_name, setMiddleName] = useState("");
  const [last_name, setLastName] = useState("");
  const [extension, setExtension] = useState("");
  const [purpose, setPurpose] = useState("");
  const [HouseNo, setHouseNo] = useState("");
  const [ZoneNo, setZoneNo] = useState("");
  const [fmi, setFmi] = useState(0);
  const [occupation, setOccupation] = useState("");
  const [placeOfWork, setPlaceOfWork] = useState("");
  const [Office, setOffice] = useState("");
  const [age, setAge] = useState(0);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(""); // chosen family member


  // Certificate options
  const [certificateType, setCertificateType] = useState("indigency");

  // Issuer info
  const [issuerFirstName, setIssuerFirstName] = useState("");
  const [issuerLastName, setIssuerLastName] = useState("");
  const [issuerPosition, setIssuerPosition] = useState("");

  // Record check
  const [hasPendingRecord, setHasPendingRecord] = useState(false);
  const [loading, setLoading] = useState(false);

  // Dates
  const [date] = useState(() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  });

  const expiration = new Date(date);
  expiration.setMonth(expiration.getMonth() + 1);

  const formatDate = (d) =>
    d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const formattedDate = formatDate(date);
  const formattedExpiration = formatDate(expiration);

  const certificateTitles = {
  indigency: "Certificate of Indigency",
  attestation: "Certificate of Attestation",
  certificate: "Certificate of Residency",
  others: "Certificate of Residency" // or another label you prefer
};
// Print Certificate
const printCertificate = useCallback(() => {
  window.print();
}, []);


  // ✅ Helper functions
  function getFullName() {
    return `${last_name}${extension ? `, ${extension}` : ""} ${first_name} ${middle_name}`.trim();
  }

  function getFMI() {
    return fmi.toLocaleString("en-PH");
  }

  function getOccupation() {
    return occupation || "unemployed";
  }

  function getAge() {
    return age || "N/A";
  }

  function getPlaceofwork() {
  return placeOfWork || "ROROGAGUS PROPER, MARAWI CITY, LANAO DEL SUR";
}

  function getOffice() {
  return Office;
}


  // Certificate templates
const certificateContent = {
  indigency: {
    h2: (
      <>
        This is to CERTIFY that MS/MR. <strong>{getFullName()}</strong>,{" "}
        <strong>{getAge()}</strong> years old, is a bonafied resident at <strong>Purok-{ZoneNo}</strong>, ROROGAGUS PROPER, MARAWI CITY,
        LANAO DEL SUR, is currently a <strong>{getOccupation()}</strong> at{" "}
        <strong>{getOffice()}</strong>, <strong>{getPlaceofwork()}</strong>, earning a monthly income of Php{" "}
        <strong>{getFMI()}</strong>.
      </>
    ),
    h3: (
      <>
       Further Certifies that he/she belongs to an Indeigent family which has proven to be below the poverty line.
       This Certification is issued upon request for availing <strong>{purpose}</strong>,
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
        This is to CERTIFY that MS/MR. <strong>{getFullName()}</strong>,{" "}
        <strong>{getAge()}</strong> years old, residing at ROROGAGUS PROPER, MARAWI CITY,
        LANAO DEL SUR, is currently a <strong>{getOccupation()}</strong> at{" "}
        <strong>{getOffice()}</strong>, <strong>{getPlaceofwork()}</strong>, earning a monthly income of Php{" "}
        <strong>{getFMI()}</strong>.
      </>
    ),
    h3: (
      <>
        Following a thorough assessment and validation of the client's socio-economic
        profile conducted by the undersigned Barangay Official, it has been determined
        that <strong>{getFullName()}</strong> is an individual receiving income below the
        statutory minimum wage and is facing significant financial challenges due to
        inflation and the rising prices of goods and services. The above-mentioned income
        remains insufficient to meet unforeseen expenses for <strong>{purpose}</strong>,
        on top of the family's monthly household expenses amounting to Php{" "}
        <strong>{getFMI()}</strong>, thus further straining their limited financial
        resources.
      </>
    ),
    h4: (
      <>
        Patient Name: <strong>{selectedMember}</strong>
      </>
    ),
    h5: (
      <>
        This certification is issued upon the request of the above-named person for
        whatever legal purpose it may serve.
      </>
    ),
    h6: (
      <>
        I declare under pain of criminal liability that all the information provided
        herein is <strong>TRUE, CORRECT, VALID, and COMPLETE</strong> pursuant to
        existing laws, rules, and regulations of the Republic of the Philippines.
      </>
    ),
  },
  certificate: {
    h2: (
      <>
        This is to CERTIFY that MS/MR. <strong>{getFullName()}</strong>,{" "}
        <strong>{getAge()}</strong> years old, is a bonafied resident at <strong>Purok-{ZoneNo}</strong>, ROROGAGUS PROPER, MARAWI CITY,
        LANAO DEL SUR, is currently a <strong>{getOccupation()}</strong> at{" "}
        <strong>{getOffice()}</strong>, <strong>{getPlaceofwork()}</strong>, earning a monthly income of Php{" "}
        <strong>{getFMI()}</strong>.
      </>
    ),
    h3: (
      <>
       This is to certify further that the above-named applicant has a good moral character and no derogatory record or any complaints filed againts him as far as this office concern.
      </>
    ),
    h4: (
      <>
       This Certification is issued upon request for availing <strong>{purpose}</strong>,
       and for whatever legal matters it may serve best.
      </>
    ),
  },
  others: {
    h2: (
      <>
        This is to CERTIFY that <strong>{getFullName()}</strong> is a resident of this
        Barangay.
      </>
    ),
    h3: (
      <>
        The above-named person is recognized as a community member.
      </>
    ),
    h4: (
      <>
        This certificate is issued upon the request of the person for{" "}
        <strong>{purpose}</strong>.
      </>
    ),
  },
};


  // ✅ Debounced fetching of user data
  useEffect(() => {
    if (!typedId.trim()) return;
    const delay = setTimeout(() => {
      setAccountId(typedId);
    }, 800);
    return () => clearTimeout(delay);
  }, [typedId]);

  // Fetch certificate holder data
  useEffect(() => {
    if (!account_id) return;
    setLoading(true);
    axios
      .get(`${ BASE_URL }/user/${account_id}`)
      .then((res) => {
        const user = res.data[0] || {};
        setFirstName(user.first_name || "");
        setMiddleName(user.middle_name || "");
        setLastName(user.last_name || "");
        setExtension(user.extension || "");
        setHouseNo(user.HouseNo || "");
        setZoneNo(user.ZoneNo || "");
        setHasPendingRecord(Number(user.record) === 1);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        setLoading(false);
      });
  }, [account_id]);



// Fetch income info
useEffect(() => {
  if (!account_id) return;
  axios
    .get(`${ BASE_URL }/i_info/${account_id}`)
    .then((res) => {
      const info = res.data[0] || {};
      setFmi(Number(info.fmi) || 0);
      setOccupation(info.occupation || "");
      setOffice(info.Office || ""); // ✅ NEW
      setPlaceOfWork(info.Placeofwork || ""); // ✅ NEW
      if (
        Number(info.fmi) > 20000 &&
        (certificateType === "indigency" || certificateType === "attestation")
      ) {
        setCertificateType("certificate");
      }
    })
    .catch((err) => console.error("Error fetching income:", err));
}, [account_id]);


  // Fetch personal info
  useEffect(() => {
    if (!account_id) return;
    axios
      .get(`${ BASE_URL }/userpinfo/${account_id}`)
      .then((res) => {
        const info = res.data || {};
        setAge(info.Age || 0);
      })
      .catch((err) => console.error("Error fetching personal info:", err));
  }, [account_id]);

  // Fetch issuer info
  useEffect(() => {
    const loggedInID = localStorage.getItem("IDNumber");
    if (!loggedInID) return;
    axios
      .get(`${ BASE_URL }/user/${loggedInID}`)
      .then((res) => {
        const issuer = res.data[0] || {};
        setIssuerFirstName(issuer.first_name || "");
        setIssuerLastName(issuer.last_name || "");
        setIssuerPosition(issuer.position || "Barangay Chairman");
      })
      .catch((err) => console.error("Error fetching issuer:", err));
  }, []);

  // Fetch family members for the currently typed account ID
useEffect(() => {
  if (!account_id) return;

  axios
    .get(`${ BASE_URL }/userfamily/${account_id}`)
    .then((res) => {
      const familyId = res.data.family_id;
      if (!familyId) {
        setFamilyMembers([]);
        return;
      }

      return axios.get(`${ BASE_URL }/family_membersfull/${familyId}`);
    })
    .then((res) => {
      if (res) setFamilyMembers(res.data || []);
    })
    .catch((err) => console.error("Error fetching family members:", err));
}, [account_id]); // <-- dependency on the typed/finalized account_id



  // Generate PDF
  const generateCertificatePDF = useCallback((type) => {
    if ((type === "indigency" || type === "attestation") && fmi > 20000) return;
    if (!ref.current) return;
    html2canvas(ref.current, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("portrait", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${type.toUpperCase()}_Certificate.pdf`);
    });
  }, [fmi]);

  const onButtonClick = useCallback(() => {
    if (hasPendingRecord) {
      alert("You have a pending record at the BRGY. Please resolve it at the BRGY hall.");
      return;
    }
    if (certificateType === "all") {
      const types = ["certificate", "others"];
      if (fmi <= 20000) types.unshift("indigency", "attestation");
      types.forEach((type) => generateCertificatePDF(type));
    } else {
      generateCertificatePDF(certificateType);
    }
  }, [certificateType, hasPendingRecord, fmi, generateCertificatePDF]);

  // QR Encrypt
  // QR Encrypt
const encryptData = (data, password) => CryptoJS.AES.encrypt(data, password).toString();

// Build transaction number (same as shown in certificate header)
const transactionNumber = `${account_id} | ${HouseNo}-${ZoneNo} | ${new Date(date)
  .toLocaleDateString("en-US", { year: "2-digit", month: "2-digit", day: "2-digit" })
  .replace(/\//g, "-")}`;

const encryptedQRCodeValue = encryptData(
  `Certification: ${certificateType.toUpperCase()}
      Transaction No: ${transactionNumber}
      Purpose: ${purpose}
      Date: ${formattedDate}
      Expiration: ${formattedExpiration}
      Account ID: ${account_id}
      Certificate Holder: ${getFullName()}
      Family Member: ${selectedMember || "N/A"}`,
        account_id
      );

const qrCodeURL = `http://10.0.22.19:5173/CertVerification?data=${encodeURIComponent(
  encryptedQRCodeValue
)}&id=${account_id}`;


  if (loading) return <p>Loading...</p>;

  return (
    <div className="cert-wrapper">
      <div className="input">
        <h2>Modify your Document</h2>
        <select value={certificateType} onChange={(e) => setCertificateType(e.target.value)}>
          {fmi <= 20000 && <option value="indigency">Indigency</option>}
          {fmi <= 20000 && <option value="attestation">Attestation</option>}
          <option value="certificate">Certificate</option>
          <option value="others">Others</option>
        </select>
{certificateType === "attestation" && (
  <select
    value={selectedMember}
    onChange={(e) => setSelectedMember(e.target.value)}
  >
    <option value="">-- Select Family Member --</option>
    {familyMembers.map((m) => (
      <option key={m.account_id} value={m.name}>
        {m.name} ({m.relation})
      </option>
    ))}
  </select>
)}


        <input
          type="number"
          placeholder="Enter ID number"
          value={typedId}
          onChange={(e) => setTypedId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
        />

        <button className="download-btn" onClick={onButtonClick}>
  <i className="fas fa-file-pdf"></i> Download PDF
</button>

<button className="print-btn" onClick={printCertificate}>
  <i className="fas fa-print"></i> Print Document
</button>


      </div>

      <div className="container" ref={ref}>
        {hasPendingRecord ? (
          <div className="pending-message">
            <h2>You have a pending record at the BRGY. Please resolve it at the BRGY hall.</h2>
          </div>
        ) : (
          <div className={`content ${certificateType}-cert`}>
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
    {account_id} | {HouseNo}-{ZoneNo} | {new Date(date).toLocaleDateString("en-US", {
      year: "2-digit",
      month: "2-digit",
      day: "2-digit",
    }).replace(/\//g, "-")}
  </strong>
</p>

                <div className="certificatio">
  <h1>{certificateTitles[certificateType]}</h1>
</div>

              </div>
              <div className="logo2"><img src={logo2} alt="logo2" /></div>
            </div>

            <h1>TO WHOM IT MAY CONCERN;</h1>

            {certificateType !== "all" && (
              <>
                <h2>{certificateContent[certificateType].h2}</h2>
                <h3>{certificateContent[certificateType].h3}</h3>
                <h4>{certificateContent[certificateType].h4}</h4>
                <h5>{certificateContent[certificateType].h5}</h5>
                <h6>Issued on this <strong>{formattedDate}</strong>, at Barangay Rorogagus Proper, Marawi City, Lanao Del Sur, 9700</h6>
              </>
            )}
           <div className={`${certificateType}-chairman`}>
  <img src={signature} alt="Chairman Signature" className="signature" />
  <h1>
    Digitally Signed: MUHAMMADMACOD S. MANGODATO JR.{" "}
    {new Date(date).toLocaleDateString("en-US", {
      year: "2-digit",
      month: "2-digit",
      day: "2-digit",
    }).replace(/\//g, "-")}
  </h1>
  <h2>Hon. MUHAMMADMACOD S. MANGODATO JR.</h2>
  <h3>Barangay Chairman</h3>
</div>
       
             <h6>{certificateContent[certificateType].h6}</h6>
                {certificateType === "attestation" && (
  <div className="chairman">
    <h1>{getFullName()}</h1>
    <h2>Signature over printed name</h2>
  </div>
)}
<div className={`${certificateType}-qrcode`}>
              <QRCode value={qrCodeURL} size={150} fgColor="#000000ff" bgColor="#ffffff" />
              <h4>accept if QR-code is Authenticated</h4>
              {/* <h6>Valid Until: <strong>{formattedExpiration}</strong></h6> */}
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Cert;
