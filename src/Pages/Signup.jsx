import React, { useState } from "react";
import { addUser, setCurrentUser, getUsers } from "../Services/localStorageService.js";

function Signup({ setCurrentUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      return alert("Email Exists already");
    }
    const newUser = { name, email, password };
    addUser(newUser);
    setCurrentUser(newUser);
    setCurrentUser && setCurrentUser(newUser);
    window.location.href='/login';
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h3 className="fs-1 fw-bold text-center">Sign Up</h3>
        <form onSubmit={handleSubmit} className="bg-secondary p-4 mt-5 rounded-3">
          <div className="mb-3">
            <label className="form-label fw-bold fs-4">Name:</label>
            <input className="form-control" value={name} placeholder="Enter your name" onChange={e => setName(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold fs-4">Email:</label>
            <input type="email" className="form-control" value={email} placeholder="Enter your email" onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold fs-4">Password:</label>
            <input type="password" className="form-control" minLength={5} value={password} placeholder="Enter your password" onChange={e => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-dark" type="submit">Create account</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
