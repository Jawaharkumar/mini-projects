
import axios from "axios";
import React, { useEffect, useState } from "react"
import { API_URL } from "../Constants/URL";
import { useNavigate } from 'react-router-dom'
function Update() {
  const [FirstName, setFirstName] = useState('')
  const [LastName, setLasttName] = useState('')
  const [id, setID] = useState('');
  const [Checked, setChecked] = useState(false);
       const navigate = useNavigate();

const updateUser = async (event) => {
  event.preventDefault();

  await axios.put(API_URL + id, {
    FirstName,
    LastName,
    Checked
  });

  navigate('/read');
}
  useEffect(() => {
    setID(localStorage.getItem('id'));
    setFirstName(localStorage.getItem('FirstName'))
    setLasttName(localStorage.getItem('LastName'))
    setChecked(localStorage.getItem('Checked')==='true')
  }, [])
  return (
    <form className="form" onSubmit={updateUser} >
      <label>First Name:</label>
      <input type="text" value={FirstName} onChange={event => setFirstName(event.target.value)} placeholder='Enter Fname' required /><br></br><br></br>
      <label>Last Name:</label>
      <input type="text" value={LastName} onChange={event => setLasttName(event.target.value)} placeholder='Enter Lname' /><br></br><br></br>

      <input type="checkbox" checked={Checked} onChange={event => setChecked(event.target.checked)} />
      <label>Agree Terms&Condition</label><br></br><br></br>
      <button  >UPDATE</button>
    </form>
  )

}

export default Update