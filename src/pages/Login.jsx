import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const users = [
    { id: 1, email: "sudip@gmail.com", password: "admin", role: "admin" },
    { id: 2, email: "sarthak@gmail.com", password: "sudip", role: "user" },
    { id: 3, email: "sahil@gmail.com", password: "sahil", role: "user" },
    { id: 4, email: "shrvan@gmail.com", password: "shrvan", role: "user" },
    { id: 5, email: "jay@gmail.com", password: "jay", role: "user" },
  ];

  const handlelogin = (e) => {
    e.preventDefault();

    console.log(email);
    console.log(password);


    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (found) {
      alert("login successfull")
      if (found.role === "admin") {
        navigate("/adminpage");
      }
      else {
        navigate("/userpage");
      }
    }
    else {
      alert("invaild")
    }
  }


  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back 💀</h2>
        <p>Please login to continue</p>

        <form onSubmit={handlelogin}>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;