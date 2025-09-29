import React, { useState, useEffect, useRef, useCallback } from "react";
import "../styles/ID.css";
import logo2 from "../assets/logo1.png";
import logo1 from "../assets/logo.png";
import bp from "../assets/bp.png";
import QRCode from "react-qr-code";
import axios from "axios";
import Barcode from "react-barcode";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { BASE_URL } from "../config";

const ID = () => {
  const ref = useRef(null); // ✅ used for PDF/Print capture

  const [IDNumber, setIDNumber] = useState(localStorage.getItem("IDNumber") || "");
  const [typedId, setTypedId] = useState(IDNumber);
  const [first_name, setFirstName] = useState("");
  const [middle_name, setMiddleName] = useState("");
  const [last_name, setLastName] = useState("");
  const [extension, setExtension] = useState("");
  const [ZoneNo, setZoneNo] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [c_status, setC_status] = useState("");
  const [religion, setReligion] = useState("");
  const [nationality, setNationality] = useState("");
  const [ResidentType, setResidentType] = useState("");
  const [headName, setHeadName] = useState("");
  const [headRelation, setHeadRelation] = useState("");
  const [headContact, setHeadContact] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [userImage, setUserImage] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [loading, setLoading] = useState(false);

 const generateIDPDF = useCallback(() => {
  if (!ref.current) return;

  const widthInch = 3.375;
  const heightInch = 2.125;
  const mmPerInch = 25.4;
  const pdfWidth = widthInch * mmPerInch;
  const pdfHeight = heightInch * mmPerInch;

  const idElements = ref.current.querySelectorAll(".IDcontainer");

  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [pdfWidth, pdfHeight],
  });

  // Wait for all images in each ID container to load
  const loadImages = (el) => {
    const images = el.querySelectorAll("img");
    const promises = Array.from(images).map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) resolve();
          else img.onload = img.onerror = resolve;
        })
    );
    return Promise.all(promises);
  };

  const promises = Array.from(idElements).map((el) =>
    loadImages(el).then(() =>
      html2canvas(el, { scale: 3, useCORS: true }).then((canvas) =>
        canvas.toDataURL("image/png")
      )
    )
  );

  Promise.all(promises).then((images) => {
    images.forEach((img, index) => {
      if (index > 0) pdf.addPage([pdfWidth, pdfHeight], "landscape");
      pdf.addImage(img, "PNG", 0, 0, pdfWidth, pdfHeight);
    });
    pdf.save(`Barangay_ID_${getFullName().replace(/\s+/g, "_")}.pdf`);
  });
}, [IDNumber, first_name, middle_name, last_name]);




  // ✅ Print
  const printID = useCallback(() => {
    window.print();
  }, []);

  // Fetch user info
  useEffect(() => {
    if (!IDNumber) return;
    setLoading(true);
    axios
      .get(`${ BASE_URL }/user/${IDNumber}`)
      .then((res) => {
        const user = res.data[0] || {};
        setFirstName(user.first_name || "");
        setMiddleName(user.middle_name || "");
        setLastName(user.last_name || "");
        setExtension(user.extension || "");
        setZoneNo(user.ZoneNo || "");
        setResidentType(user.ResidentType || "");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        setLoading(false);
      });
  }, [IDNumber]);

  

  useEffect(() => {
  if (!IDNumber) return;
  setLoading(true);
  axios
    .get(`${ BASE_URL }/IDhead/${IDNumber}`)
    .then((res) => {
      const head = res.data || {};
      if (head.first_name) {
        const fullHeadName = `${head.last_name || ""}${head.extension ? `, ${head.extension}` : ""} ${head.first_name || ""} ${head.middle_name || ""}`.trim();
        setHeadName(fullHeadName);
      }
      setHeadRelation(head.relation );
      setHeadContact(head.c_no || "");
      setLoading(false);
    })
    .catch((err) => {
      console.error("Error fetching head of family:", err);
      setLoading(false);
    });
}, [IDNumber]);



  // Fetch personal info
  useEffect(() => {
    if (!IDNumber) return;
    setLoading(true);
    axios
      .get(`${ BASE_URL }/pinfo/${IDNumber}`)
      .then((res) => {
        const personal = res.data[0] || {};
        setGender(personal.gender || "");
        setC_status(personal.c_status || "");
        setReligion(personal.religion || "");
        setNationality(personal.nationality || "");
        if (personal.DOB) {
          const dateObj = new Date(personal.DOB);
          const formatted = dateObj.toISOString().split("T")[0];
          setDob(formatted);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching personal info:", err);
        setLoading(false);
      });
  }, [IDNumber]);

  useEffect(() => {
    const today = new Date();
    setIssueDate(today.toISOString().split("T")[0]);
    const valid = new Date(today);
    valid.setFullYear(valid.getFullYear() + 5);
    setValidUntil(valid.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (!typedId.trim()) return;
    const delay = setTimeout(() => {
      setIDNumber(typedId);
    }, 800);
    return () => clearTimeout(delay);
  }, [typedId]);

  useEffect(() => {
  if (!typedId.trim()) return;

  axios.get(`${ BASE_URL }/images/${typedId}`)
    .then(res => {
      if (res.data && res.data.length > 0) {
        const image = res.data[0]; // fetch the last uploaded image
        setUserImage(`${ BASE_URL }/uploads/${image.file_name}`);
      } else {
        setUserImage(""); // no image
      }
    })
    .catch(err => {
      console.error("Error fetching user image:", err);
      setUserImage("");
    });
}, [typedId]);




  function formatDOB(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    const yy = String(date.getFullYear()).slice(-2);
    return `${mm}-${dd}-${yy}`;
  }

  function formatValid(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yy = String(date.getFullYear()).slice(-2);
    return `${mm}/${yy}`;
  }

  function getFullName() {
    return `${last_name}${extension ? `, ${extension}` : ""} ${first_name} ${middle_name}`.trim();
  }
  function getGradientStyle(type) {
  switch (type.toLowerCase()) {
    case "permanent":
      return { background: "linear-gradient(90deg, #1100ff 30%, #e60000 80%)" }; // blue → red
    case "temporary":
      return { background: "linear-gradient(90deg, #1100ff 30%, #FFD700 80%)" }; // blue → yellow
    case "pwd":
      return { background: "linear-gradient(90deg, #1100ff 30%, #00cc44 80%)" }; // blue → green
    case "senior citizen":
      return { background: "linear-gradient(90deg, #1100ff 30%, #ff8800 80%)" }; // blue → orange
    default:
      return { background: "linear-gradient(90deg, #1100ff 30%, #999 80%)" }; // fallback blue → gray
  }
}


  const qrCodeURL = `http://10.0.22.19:5173/CertVerification?id=${IDNumber}`;

  if (loading) return <p>Loading...</p>;

  return (
    <div className="ID">
    <div className="IDcert-wrapper">
      <div className="input-group">
        <h2>Generate your ID</h2>
        <input
          type="number"
          placeholder="Enter ID number"
          value={typedId}
          onChange={(e) => setTypedId(e.target.value)}
        />
        <button className="download-btn" onClick={generateIDPDF}>
          <i className="fas fa-file-pdf"></i> Download PDF
        </button>

      </div>

      {/* ✅ Capture front + back for PDF */}
      <div ref={ref}>
        <div className="IDcontainers">
        <div className="IDcontainer">
          <div className="IDheader">
            <img src={logo2} alt="logo2" />
            <div className="IDheader-content">
              <h1>Republic of the Philippines</h1>
              <h2>Bangsamoro Autonomous Region in Muslim Mindanao</h2>
              <h2>Province of Lanao Del Sur</h2>
              <h3>Islamic City of Marawi</h3>
              <h4>ROROGAGUS PROPER</h4>
            </div>
            <img src={logo1} alt="logo1" />
          </div>

          <div className="IDbluebar">BARANGAY IDENTIFICATION CARD</div>
          <div className="IDblue" style={getGradientStyle(ResidentType)}>
  <h1>Resident Type - {ResidentType}</h1>
</div>

          <div className="IDcontent">
            <div className="IDpicture">
              <div className="pic">
                <img src={userImage || logo1} alt="profile" />
              </div>

              <div className="seal">
                <img src={bp} alt="seal" />
              </div>
              <h1>Cardholder's Signature:</h1>
            </div>

            <div className="IDcontentname">
              <h1>
                Name: <span className="value">{getFullName()}</span>
              </h1>
              <h2>
                Address:{" "}
                <span className="value">
                  Purok-{ZoneNo}, Rorogagus Proper, Marawi City, 9700
                </span>
              </h2>
              <h3>
                DoB: <span className="value">{formatDOB(dob)}</span>{" "}
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Sex:{" "}
                <span className="value">{gender}</span>
              </h3>
              <h4>
                Nationality: <span className="value">{nationality}</span>{" "}
                &nbsp;&nbsp;&nbsp;&nbsp; Civil Status:{" "}
                <span className="value">{c_status}</span>
              </h4>
              <h5>
                Religion: <span className="value">{religion}</span>{" "}
                &nbsp;&nbsp;&nbsp;&nbsp; Valid Thru:{" "}
                <span className="value">{formatValid(validUntil)}</span>
              </h5>
            </div>
          </div>

          <div className="IDBAR front-qr rotated-barcode">
            <Barcode
              value={typedId || IDNumber}
              format="CODE128"
              width={1.5}
              height={30}
              displayValue={true}
              fontSize={20}
              background="transparent"
            />
          </div>
        </div>
       

        {/* BACK SIDE */}
        <div className="IDcontainer">
          <div className="IDbackcontent">
            <div className="IDQR back-qr">
              <QRCode
                value={qrCodeURL}
                size={60}
                fgColor="#000000"
                bgColor="#ffffff"
              />
            </div>
            <div className="emergency">
              <h1>IN CASE OF EMERGENCY</h1>
              <h2>Name: {headName || "N/A"}</h2>
              <h3>Relation: {headRelation || "N/A"}</h3>
              <h4>Contact #: {headContact || "N/A"}</h4>
            </div>

            <div className="certify">
              <h1>
                This is to certify that the person whose picture and name
                appears in front is a resident of BARANGAY ROROGAGUS PROPER,
                MARAWI CITY.
              </h1>
            </div>
          </div>
          <div className="chairman">
            <h1>Hon. MUHAMMADMACOD S. MANGODATO JR.</h1>
            <h2>Punong Barangay</h2>
          </div>
           </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ID;
