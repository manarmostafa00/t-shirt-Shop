import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers , setCurrentUser as saveUserToLS} from "../Services/localStorageService.js";

function Login({ setCurrentUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
       alert("Invalid User.. You Need To sign up");
       navigate("/signup");
       return;
    }
    saveUserToLS(user);
    setCurrentUser(user);
    alert("Login successful ");
    navigate("/home"); 
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h1 className="fs-1 fw-bold text-center">Login</h1>
        <form onSubmit={handleSubmit} className="bg-secondary p-4 mt-5 rounded-3">
          <div className="mb-3">
            <label className="form-label fw-bold fs-4">Email</label>
            <input type="email" className="form-control" value={email} placeholder="Enter your email" onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold fs-4">Password:</label>
            <input type="password" className="form-control" value={password} placeholder="Enter your password" onChange={e => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-dark" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
