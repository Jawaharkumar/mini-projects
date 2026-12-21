import React, { useState } from 'react'
import { API_URL } from '../Constants/URL'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Create() {
  const [FirstName, setFirstName] = useState('')
  const [LastName, setLasttName] = useState('')
  const [Checked, setChecked] = useState(false);
  const navigate=useNavigate();
  const postData = async(event) => {
    event.preventDefault();
   await axios.post(API_URL,{
      FirstName,
      LastName,
      Checked
    });
    navigate('/read');

  }
  return (
    <form className="form" onSubmit={postData}>
      <label>First Name:</label>
      <input type="text" value={FirstName} onChange={event=>setFirstName(event.target.value)} placeholder='Enter Fname' required /><br></br><br></br>
      <label>Last Name:</label>
      <input type="text" value={LastName}  onChange={event=>setLasttName(event.target.value)}placeholder='Enter Lname' /><br></br><br></br>

      <input type="checkbox" value={Checked} onChange={event=>setChecked(event.target.checked)} />
      <label>Agree Terms&Condition</label><br></br><br></br>
      <button >SUBMIT</button>
    </form>
  )
}

export default Create