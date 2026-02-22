import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    axios.post("http://localhost/e-commerce/public/api/login", {
      email,
      password
    })
    .then((response) => {
      if (response.data.status) {
        console.log(response.data);
      
        // Store token object as JSON string
        // localStorage.setItem("authToken", JSON.stringify(response.data.token));
        localStorage.setItem("authToken", response.data.token);

      
        // Store user object
        localStorage.setItem("user", JSON.stringify(response.data.user));
      
        navigate("/");
      }
       else {
        alert("Invalid credentials.");
      }
    })
    .catch((error) => {
      console.error("Login error:", error);
      alert("Login failed.");
    });
  };

  return (
    <div style={{ marginTop: '200px' }}>
      <div className="container">
        <div className="col-md-3">
        </div>
        <div className="col-md-6">
          <div className="row">
            <div className="mb-3">
              <label htmlFor="email">Enter User Name</label>
              <input
                type="text"
                className="form-control"
                id="email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
              />
            </div>
          </div>
          <div className="row">
            <div className="mb-3">
              <label htmlFor="password">Enter Password</label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          <div className="row">
            <div className="mb-3">
              <button className="btn btn-primary" onClick={handleLogin}>
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
