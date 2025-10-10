import React, { useState } from "react";

const Formassignment = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");

  // When input value changes
  const handleNameChange = (e) => setName(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePhoneChange = (e) => setPhone(e.target.value);

  // When button is clicked
  const handleClick = () => {
    alert("Submission Confirmed");
  };

  // When form is submitted
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("The form is submitted successfully!");
  };

  return (
    <div>
      <h2>Enter Your Details Plz</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={handleNameChange}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={handleEmailChange}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter phone"
          value={phone}
          onChange={handlePhoneChange}
        />
        <br /><br />

        <button type="submit" onClick={handleClick}>
          Submit
        </button>
      </form>

      <br />
      <h4>Entered Details:</h4>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Status: {status}</p>
    </div>
  );
};

export default Formassignment;
