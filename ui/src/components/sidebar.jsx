import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import Avatar from "../assets/rp.jpg";
import axios from "axios";
import "../styles/sidebar.css";
import { BASE_URL } from "../config";

const Sidebar = ({ notGeneratedCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [userImage, setUserImage] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [userCerts, setUserCerts] = useState([]);
  const [newBadge, setNewBadge] = useState(false);

  const UserType = localStorage.getItem("UserType");
  const IDNumber = localStorage.getItem("IDNumber");
  const location = useLocation();

  // Auto night mode (6pm–6am)
  const isNightTime = () => {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6;
  };

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode !== null) {
      const mode = savedMode === "true";
      setDarkMode(mode);
      document.body.classList.toggle("dark-mode", mode);
    } else {
      const autoMode = isNightTime();
      setDarkMode(autoMode);
      document.body.classList.toggle("dark-mode", autoMode);
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      document.body.classList.toggle("dark-mode", !prev);
      localStorage.setItem("darkMode", !prev);
      return !prev;
    });
  };

  // fetch user info + image
  useEffect(() => {
    if (!IDNumber) return;

    axios
      .get(`${BASE_URL}/user/${IDNumber}`)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          const user = res.data[0];
          setFirstName(user.first_name || "");
          setLastName(user.last_name || "");
        }
      })
      .catch((err) => console.error(err));

    axios
      .get(`${BASE_URL}/images/${IDNumber}`)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          const image = res.data[0];
          setUserImage(`${BASE_URL}/uploads/${image.file_name}`);
        }
      })
      .catch((err) => console.error(err));
  }, [IDNumber]);

  // ✅ Fetch user certificate requests for notification badge
  useEffect(() => {
    if (!IDNumber || UserType !== "user") return;

    const fetchUserCerts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/certrequest/${IDNumber}`);
        const certs = res.data || [];
        setUserCerts(certs);

        const generatedCount = certs.filter((row) => row.file_path).length;
        const lastSeen = parseInt(localStorage.getItem("lastSeenGenerated") || "0", 10);

        if (generatedCount > lastSeen) {
          setNewBadge(true);
        }
      } catch (err) {
        console.error("Failed to fetch user certs:", err);
      }
    };

    fetchUserCerts();
    const interval = setInterval(fetchUserCerts, 5000);
    return () => clearInterval(interval);
  }, [IDNumber, UserType]);

  // ✅ Clear badge when user opens Document Request page
  useEffect(() => {
    if (location.pathname === "/certrequest" && userCerts.length > 0) {
      const generatedCount = userCerts.filter((row) => row.file_path).length;
      localStorage.setItem("lastSeenGenerated", generatedCount.toString());
      setNewBadge(false);
    }

    setIsOpen(false);
  }, [location, userCerts]);

  const handleToggle = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Hamburger */}
      <div className="drawer-toggle" onClick={handleToggle}>
        <FontAwesomeIcon icon={faBars} size="lg" />
      </div>

      {/* Sidebar */}
      <div className={`sidebar-drawer ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header mobile-layout">
          <img src={userImage || Avatar} alt="User" className="sidebar-logo" />
          <div className="user-info">
            <p>Welcome,</p>
            <h5>
              <strong>{first_name} {last_name}</strong>
            </h5>
          </div>
          <button className="dark-mode-btn" onClick={toggleDarkMode}>
            <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
          </button>
        </div>

        <ul>
          {(UserType === "admin" || UserType === "official") && (
            <>
              <li><Link to="/adminhome">Admin Home</Link></li>
              <li>
                <Link to="/certrequests">
                  Cert Request{" "}
                  {notGeneratedCount > 0 && (
                    <span className="badge">{notGeneratedCount}</span>
                  )}
                </Link>
              </li>
              <li><Link to="/name">Names</Link></li>
              <li><Link to="/loginname">Accounts</Link></li>
              <li><Link to="/family">Families</Link></li>
              <li><Link to="/Record">Pending Records</Link></li>
              <li><Link to="/id">ID</Link></li>
            </>
          )}

          {UserType === "user" && (
            <>
              <li><Link to="/userhome">Home</Link></li>
              <li>
                <Link to="/certrequest">
                  Document Request{" "}
                  {newBadge && <span className="badge">!</span>}
                </Link>
              </li>
              <li><Link to="/id">ID</Link></li>
            </>
          )}

          <li><Link to="/logout">Logout</Link></li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
