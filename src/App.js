import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', contact: '', username: '', password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
    <div className="container form-container">
      <h1 className="text-center form-title">Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">First Name</label>
            <input type="text" name="firstName" className="form-control" placeholder="First Name" onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Last Name</label>
            <input type="text" name="lastName" className="form-control" placeholder="Last Name" onChange={handleChange} />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Email address</label>
            <input type="email" name="email" className="form-control" placeholder="Enter email" onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Contact</label>
            <input type="text" name="contact" className="form-control" placeholder="Contact" onChange={handleChange} />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Username</label>
          <input type="text" name="username" className="form-control" placeholder="Username" onChange={handleChange} />
        </div>

        <div className="mb-4">
          <label className="form-label">Password</label>
          <input type="password" name="password" className="form-control" placeholder="Password" onChange={handleChange} />
        </div>

        <button type="submit" className="btn btn-primary btn-submit">Submit</button>
      </form>
    </div>
  );
}

export default App;