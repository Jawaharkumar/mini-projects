// import {useState,useEffect}from 'react'
// import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function EmpDetails() {
  const [EmployeeName, setEmployeeName] = useState('');
  const [EmployeeId, setEmployeeId] = useState('');
  const [Email, setEmail] = useState('');
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [Address, setAddress] = useState('');
  const [Designation, setDesignation] = useState('');
  const [Salary, setSalary] = useState('');
  const [EmployeeStatus, setEmployeeStatus] = useState('');
  const [JoiningDate, setJoiningDate] = useState('');

  const Confrim = (event) => {
    event.preventDefault();
    const Details = {

      EmployeeName,
      EmployeeId,
      Email,
      PhoneNumber,
      Address,
      Designation,
      Salary,
      EmployeeStatus,
      JoiningDate
    };
    // console.log("test",Details);
       sessionStorage.setItem(
    "EmployeeDetails",
    JSON.stringify(Details)
  );

  }
  return (
    <div className="container">
      <form className="empform" onSubmit={Confrim}>
        <h2 >EmployeeDetails</h2><br />
        <div className="form-group">
          <label >EmployeeName:</label>
          <input
            type='text'
            value={EmployeeName}
            onChange={(event) => setEmployeeName(event.target.value)}
            placeholder="Enter EmpName" minLength={3} required /><br />
        </div>
        <div className="form-group">
          <label>EmployeeId:</label>
          <input
            type='number'
            value={EmployeeId}
            onChange={(event) => setEmployeeId(event.target.value)}
            placeholder="Enter EmpId" required /><br />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input type="email"
            value={Email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder='Email' required /><br />
        </div>
        <div className="form-group">
          <label>PhoneNumber:</label>
          <input type="tel"
            value={PhoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
            placeholder='Number' maxLength={10} required /><br />
        </div>
        <div className="form-group">
          <label>Address:</label>
          <textarea type="address"
            value={Address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Enter your address" rows="4" cols="30" required></textarea><br />
        </div>
        <div className="form-group">
          <label>Designation:</label>
          <select value={Designation}
            onChange={(event) => setDesignation(event.target.value)} required >
            <option value="">"select Designation"</option>
            <option>Software Developer</option>
            <option>Front-end Developer</option>
            <option>Back-end Developer</option>
            <option>FullStack Developer</option>
            <option>Software Tester</option>
            <option>HR Management</option>
            <option>Team Leader</option>
          </select><br />
        </div>
        <div className="form-group">
          <label>Salary:</label>
          <input type="number"
            value={Salary}
            onChange={(event) => setSalary(event.target.value)}
            placeholder='sal' required /><br />
        </div>
        <div className="form-group">
          <label>EmployeeStatus:</label>
          <input type='text'
            value={EmployeeStatus}
            onChange={(event) => setEmployeeStatus(event.target.value)}
            placeholder='Empstatus' required /><br />
        </div>
        <div className="form-group">
          <label>JoiningDate:</label>
          <input type="date"
            value={JoiningDate}
            onChange={(event) => setJoiningDate(event.target.value)}
            required /><br />
        </div>
        <div className="form-button">
          <button type='submit' >SUBMIT</button>
          <button type='reset'>CLEAR</button>
        </div>

      </form>
    </div>
  )
}

export default EmpDetails;