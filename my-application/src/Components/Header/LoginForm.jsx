import axios from "axios";
import { useState } from "react";

function LoginForm({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("login"); // default to login
  const [formData, setFormData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // REGISTER handler
  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/register", {
        username: formData.username,
        firstname: formData.firstname,
        lastname: formData.lastname,
        email: formData.email,
        password: formData.password
      });

      setMessage(res.data.message);
      setActiveTab("login"); // switch to login after successful registration
    } catch (err) {
      if (err.response) {
        setMessage(`Error: ${err.response.data.error}`);
      } else {
        setMessage("Error: Cannot connect to server.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // LOGIN handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        username: formData.username,
        password: formData.password
      });

      setMessage(res.data.message);
      // Optionally, store JWT token in localStorage
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      if (err.response) {
        setMessage(`Error: ${err.response.data.error}`);
      } else {
        setMessage("Error: Cannot connect to server.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      id="login-form"
      className={`popup-login-register ${isOpen ? "show" : ""}`}
      style={{ visibility: isOpen ? "visible" : "hidden" }}
    >
      <div className="form-inner">
        <button className="closeButton" onClick={onClose}>
          <i className="far fa-times" />
        </button>

        {/* Tabs */}
        <ul className="nav">
          <li className="nav-item">
            <button
              className={`nav-menu ${activeTab === "login" ? "active" : ""}`}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-menu ${activeTab === "register" ? "active" : ""}`}
              onClick={() => setActiveTab("register")}
            >
              Register
            </button>
          </li>
        </ul>

        <div className="tab-content">
          {/* LOGIN TAB */}
          {activeTab === "login" && (
            <div className="tab-pane fade active show">
              <h3>Login to your account</h3>
              {message && (
                <div style={{ padding: "10px", margin: "10px 0", color: message.includes("Error") ? "red" : "green" }}>
                  {message}
                </div>
              )}
              <form onSubmit={handleLogin}>
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                /><br />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                /><br />
                <button type="submit" disabled={isLoading}>{isLoading ? "Logging in..." : "Login"}</button>
              </form>
            </div>
          )}

          {/* REGISTER TAB */}
          {activeTab === "register" && (
            <div className="tab-pane fade active show">
              <h3>Create a new account</h3>
              {message && (
                <div style={{ padding: "10px", margin: "10px 0", color: message.includes("Error") ? "red" : "green" }}>
                  {message}
                </div>
              )}
              <form onSubmit={handleRegister}>
                <input type="text" name="username" placeholder="Username*" value={formData.username} onChange={handleChange} required /><br />
                <input type="text" name="firstname" placeholder="First name*" value={formData.firstname} onChange={handleChange} required /><br />
                <input type="text" name="lastname" placeholder="Last name*" value={formData.lastname} onChange={handleChange} required /><br />
                <input type="email" name="email" placeholder="Email*" value={formData.email} onChange={handleChange} required /><br />
                <input type="password" name="password" placeholder="Password*" value={formData.password} onChange={handleChange} required /><br />
                <button type="submit" disabled={isLoading}>{isLoading ? "Signing Up..." : "Sign Up"}</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
