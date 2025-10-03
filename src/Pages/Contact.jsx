import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message is sent.. Thank you for your contact!");
    setName(""); setEmail(""); setMsg("");
  };

  return (
    <div className="col-md-8">
      <h3 className="fw-bold fs-2 text-secondary">Contact Us</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-bold fs-4 mt-5">Name:</label>
          <input className="form-control" value={name} placeholder="Enter your name" onChange={e => setName(e.target.value)} required/>
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold fs-4">Email:</label>
          <input type="email" className="form-control" value={email} placeholder="Enter your email" onChange={e => setEmail(e.target.value)} required/>
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold fs-4">Message:</label>
          <textarea className="form-control" value={msg} placeholder="Enter your message" onChange={e => setMsg(e.target.value)} required/>
        </div>
        <button className="btn btn-secondary" type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;
