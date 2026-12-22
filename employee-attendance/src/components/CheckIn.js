import {useState,useEffect}from 'react'
import { useNavigate } from 'react-router-dom';

function CheckIn() {
  return (
    <form>
      <label>EmployeeName:</label>
      <input type='text' placeholder="Enter EmpName" minLength={3} required /><br />
      <label>EmployeeId:</label>
      <input type='number' placeholder="Enter EmpId" required /><br />
      <label>Email:</label>
      <input type="email" placeholder='Email' required /><br />
      <label>PhoneNumber:</label>
      <input type="tel" placeholder='Number' maxLength={10} required /><br />
      <label>Address:</label>
      <textarea type="address" placeholder="Enter your address" rows="4" cols="30" required></textarea><br />
      <label>Designation:</label>
      <select required >
        <option >"select Designation"</option>
        <option>Software Developer</option>
        <option>Front-end Developer</option>
        <option>Back-end Developer</option>
        <option>FullStack Developer</option>
        <option>Software Tester</option>
        <option>HR Management</option>
        <option>Team Leader</option>
      </select><br />
      <label>Salary:</label>
      <input type="number" placeholder='sal' required /><br />
      <label>Employee Status:</label>
      <input type='text' placeholder='Empstatus' required /><br />
      <label>Joining Date:</label>
      <input type="date" required /><br /><br />
      <button>SUBMIT</button> <button>CLEAR</button>
    </form>
  )
}

export default CheckIn;