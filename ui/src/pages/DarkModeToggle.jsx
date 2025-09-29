import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";


export default function DarkModeToggle() {
  // Determine initial mode based on time
  const getInitialMode = () => {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6; // true if between 6PM and 6AM
  };

  const [darkMode, setDarkMode] = useState(getInitialMode());

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Toggle dark mode manually
  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <button className="dark-mode-btn" onClick={toggleDarkMode}>
      <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
      {darkMode ? " Light Mode" : " Dark Mode"}
    </button>
  );
}
