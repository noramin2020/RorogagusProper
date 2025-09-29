import React, { useState, useEffect } from "react";
import axios from "axios";
import PinfoModal from "../Modal/pinfomodal";
import IinfoModal from "../Modal/iinfomodal";
import CinfoModal from "../Modal/cinfomodal";
import "../styles/pages.css";
import ImageUpload from "../components/image";
import { FaPhoneSquare , FaTimes, FaCheck } from "react-icons/fa"; 
import { BASE_URL } from "../config";


function InfoRecordsPage() {
  const [userData, setUserData] = useState(null);
  const [pinfo, setPinfo] = useState(null);
  const [incomeInfo, setIncomeInfo] = useState(null);
  const [cinfo, setCinfo] = useState(null);
  const [familyMembers, setFamilyMembers] = useState([]);

  const [pinfoModalOpen, setPinfoModalOpen] = useState(false);
  const [incomeModalOpen, setIncomeModalOpen] = useState(false);
  const [cinfoModalOpen, setCinfoModalOpen] = useState(false);

  const [loadingPinfo, setLoadingPinfo] = useState(false);
  const [loadingIncome, setLoadingIncome] = useState(false);
  const [loadingCinfo, setLoadingCinfo] = useState(false);
  const [loadingFamily, setLoadingFamily] = useState(false);
  const [loadingUserData, setLoadingUserData] = useState(false);

  const IDNumber = localStorage.getItem("IDNumber");

  useEffect(() => {
    fetchUserData();
    fetchUserPinfo();
    fetchIncomeInfo();
    fetchUserCinfo();
    fetchFamilyMembers();
  }, [IDNumber]);

  // ------------------ Fetch functions ------------------

  const fetchUserData = async () => {
    if (!IDNumber) return;
    try {
      const res = await axios.get(`${ BASE_URL }/name/${IDNumber}`);
      setUserData(res.data?.[0] || null);
    } catch (err) {
      console.error(err);
      setUserData(null);
    }
  };
//   const fetchUserData = async () => {
//   setLoadingUserData(true);
//   try {
//     const res = await axios.get(`${BASE_URL}/name/${IDNumber}`);
//     const data = res.data;
//     setUserData(data || {}); // store as object
//   } catch (err) {
//     console.error(err);
//     setUserData({});
//   } finally {
//     setLoadingUserData(false);
//   }
// };



  const fetchUserPinfo = async () => {
    setLoadingPinfo(true);
    try {
      const res = await axios.get(`${ BASE_URL }/pinfo/${IDNumber}`);
      setPinfo(res.data?.[0] || null);
    } catch (err) {
      console.error(err);
      setPinfo(null);
    } finally {
      setLoadingPinfo(false);
    }
  };

  const fetchIncomeInfo = async () => {
    setLoadingIncome(true);
    try {
      const res = await axios.get(`${ BASE_URL }/i_info/${IDNumber}`);
      setIncomeInfo(res.data);
    } catch (err) {
      console.error(err);
      setIncomeInfo(null);
    } finally {
      setLoadingIncome(false);
    }
  };

  // const fetchIncomeInfo = async () => {
  //   setLoadingIncome(true);
  //   try {
  //     const res = await axios.get(`${ BASE_URL }/i_info/${IDNumber}`);
  //     const data = res.data;
  //     setIncomeInfo(Array.isArray(data) ? data : data ? [data] : []);
  //   } catch (err) {
  //     console.error(err);
  //     setIncomeInfo({});
  //   } finally {
  //     setLoadingIncome(false);
  //   }
  // };

  const fetchUserCinfo = async () => {
    setLoadingCinfo(true);
    try {
      const res = await axios.get(`${ BASE_URL }/usercinfo/${IDNumber}`);
      const data = res.data;
      setCinfo(Array.isArray(data) ? data : data ? [data] : []);
    } catch (err) {
      console.error(err);
      setCinfo({});
    } finally {
      setLoadingCinfo(false);
    }
  };

  const fetchFamilyMembers = async () => {
    setLoadingFamily(true);
    try {
      const res = await axios.get(`${ BASE_URL }/family_members/${IDNumber}`);
      setFamilyMembers(res.data || []);
    } catch (err) {
      console.error(err);
      setFamilyMembers([]);
    } finally {
      setLoadingFamily(false);
    }
  };

  // ------------------ Save handlers ------------------
  const handleSavePinfo = async (formData) => {
    try {
      const res = await axios.post(`${ BASE_URL }/userpinfo/add`, { ...formData, IDNumber });
      alert(res.data.message || "Saved successfully");
      
      fetchUserPinfo();
      setPinfoModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to save personal info");
    }
  };

  const handleSaveIncomeInfo = async (formData) => {
    try {
      const res = await axios.post(`${ BASE_URL }/income/add`, { ...formData, IDNumber });
      //  const res = await axios.post(`${ BASE_URL }/i_info/add`, { ...formData, IDNumber });
      alert(res.data.message || "Saved successfully");
      fetchIncomeInfo();
      setIncomeModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to save income info");
    }
  };

  const handleSaveCinfo = async (formData) => {
    try {
      const res = await axios.post(`${ BASE_URL }/usercinfo/add`, { ...formData, IDNumber });
      alert(res.data.message || "Saved successfully");
      fetchUserCinfo();
      setCinfoModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to save contact info");
    }
  };

  // ------------------ Render ------------------
  return (
    <div className="records-container sidebar-open">

      <div className="info-columns">
        <div class="info-column col-25">
          <ImageUpload accountId={IDNumber} />
        </div>

        <div className="info-column">
          {userData && (
            <>
              <h2>Logged-in User Information</h2>
              <p><strong>Name:</strong> {`${userData.first_name} ${userData.middle_name} ${userData.last_name} ${userData.extension}`}</p>
              <p><strong>Position:</strong> {userData.Position}</p>
              <p><strong>Resident Type:</strong> {userData.ResidentType}</p>
              <p><strong>House No:</strong> {userData.HouseNo}</p>
              <p><strong>Zone No:</strong> {userData.ZoneNo}</p>
              
            </>
          )}
        </div>

          {/* Contact Info */}
        <div class="info-column col-25">
          <h2>Your Contact Information</h2>
          <button  onClick={() => setCinfoModalOpen(true)}>{cinfo ? "Update" : "Add"}</button>
          {loadingCinfo ? <p>Loading...</p> : cinfo?.length > 0 ? (
            cinfo.map(info => (
              <div key={info.id}>
                <p><strong>Gmail:</strong> {info.gmail}</p>
                <p><strong>Contact #:</strong> {info.c_no}</p>
              </div>
            ))
          ) : <p>No contact information available.</p>}
        </div>
        
        {/* Personal Info */}
        <div className="info-column">
          <h2>Your Personal Information</h2>
          <button onClick={() => setPinfoModalOpen(true)}>{pinfo ? "Update" : "Add"}</button>
          {loadingPinfo ? <p>Loading...</p> : pinfo ? (
            <>
              <p><strong>Gender:</strong> {pinfo.gender}</p>
              <p><strong>Civil Status:</strong> {pinfo.c_status}</p>
              <p><strong>Age:</strong> {pinfo.Age}</p>
              <p><strong>Date of Birth:</strong> {pinfo.DOB}</p>
              <p><strong>Religion:</strong> {pinfo.religion}</p>
              <p><strong>Nationality:</strong> {pinfo.nationality}</p>
            </>
          ) : <p>No Personal information available.</p>}
        </div>

        {/* Income Info */}
        <div className="info-column">
          <h2>Your Income Information</h2>
          <button onClick={() => setIncomeModalOpen(true)}>{incomeInfo ? "Update" : "Add"}</button>
          {loadingIncome ? <p>Loading...</p> : incomeInfo?.length > 0 ? (
            incomeInfo.map(info => (
              <div key={info.id}>
                <p><strong>Occupation:</strong> {info.occupation}</p>
                <p><strong>Income:</strong> {info.fmi}</p>
                <p><strong>Place of Work:</strong> {info.Placeofwork}</p>
                <p><strong>Office Name:</strong> {info.Office}</p>
              </div>
            ))
          ) : <p>No Income information available.</p>}
        </div>

      

        {/* Family Members */}
        <div className="info-column">
          <h2>Your Family Members</h2>
          {loadingFamily ? <p>Loading...</p> : familyMembers.length > 0 ? (
            familyMembers.map(member => (
              <div key={member.IDNumber}>
                <p><strong>Name:</strong> {`${member.first_name} ${member.middle_name} ${member.last_name} ${member.extension}`}</p>
                <p><strong>Relation:</strong> {member.relation}</p>
              </div>
            ))
          ) : <p>No family members available.</p>}
        </div>
      </div>

      {/* Modals */}
      <PinfoModal isOpen={pinfoModalOpen} onClose={() => setPinfoModalOpen(false)} onAdd={handleSavePinfo} initialData={pinfo} />
      <IinfoModal isOpen={incomeModalOpen} onClose={() => setIncomeModalOpen(false)} onAdd={handleSaveIncomeInfo} initialData={incomeInfo?.[0] || null} />
      <CinfoModal isOpen={cinfoModalOpen} onClose={() => setCinfoModalOpen(false)} onAdd={handleSaveCinfo} initialData={cinfo?.[0] || null} />
    </div>
  );
}

export default InfoRecordsPage;
