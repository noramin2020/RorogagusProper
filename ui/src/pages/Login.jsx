import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import LoginImg from "../assets/login.jpg";
import Logo from "../assets/rproper.jpg";
import LoadingIcon from "../assets/logo.png";
import { BASE_URL } from "../config";

function Login() {
  const navigate = useNavigate();

  const [IDNumber, setIDNumber] = useState("");
  const [Password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setLoginError(false);

  try {
    // Run fetch and delay in parallel
    const [response] = await Promise.all([
      fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ IDNumber, Password }),
      }),
      new Promise((resolve) => setTimeout(resolve, 5000)), // 5 sec delay
    ]);

    const data = await response.json();

    if (response.ok && data.user) {
      // Save login info
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("IDNumber", data.user.IDNumber);
      localStorage.setItem("UserType", data.user.UserType);

      // Redirect based on user type
      switch (data.user.UserType) {
        case "official":
        case "admin":
          navigate("/adminhome");
          break;
        case "user":
          navigate("/userhome");
          break;
        default:
          navigate("/error");
          break;
      }
    } else {
      setLoginError(true);
    }
  } catch (err) {
    console.error("Login error:", err);
    setLoginError(true);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className={`login-container ${loading ? "loading-active" : ""}`}>
      <div className="login-box">
        <div className="login-left">
          <img src={LoginImg} alt="Login Visual" />
        </div>

        <div className="login-right">
          <img src={Logo} alt="Logo" className="login-logo" />
          <h2>Rorogagus Proper</h2>
          <h3>Marawi City</h3>
          <form onSubmit={handleSubmit}>
            <div>
              
              <input
                placeholder="ID Number"
                type="text"
                value={IDNumber}
                onChange={(e) => setIDNumber(e.target.value)}
                required
              />
            </div>
            <div>
              
              <input
                placeholder="Password"
                type="password"
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {loading ? (
              <div className="loading-wrapper">
                <img src={LoadingIcon} alt="Loading..." className="loading-icon" />
              </div>
            ) : (
              <button type="submit">Login</button>
            )}
          </form>

          {loginError && !loading && (
            <div className="error-popup">
              <p>Invalid ID or Password. Please try again.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
