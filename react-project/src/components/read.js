
import axios from "axios";
import React, { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom'
import { API_URL } from "../Constants/URL";

function Read() {
  const [apiData, setAPIDATA] = useState([]);
  const navigate = useNavigate();

  const updateUser = (data) => {
    console.log("data",data)
    localStorage.setItem('id',data.id)
    localStorage.setItem('FirstName',data.FirstName)
    localStorage.setItem('LastName',data.LastName)
    localStorage.setItem('Checked',data.Checked)
    navigate('/update')
  }
  const deleteUser = async (id) => {
    await axios.delete(API_URL + id)
    callGetAPI();
  }

  const callGetAPI = async () => {
    const resp = await axios.get(API_URL);
    setAPIDATA(resp.data);
  }

  useEffect(() => {
    callGetAPI();
  }, []);
  return (
    <table border="1">
      <tr>
        <th>FirstName</th>
        <th>LastName</th>
        <th>Checked</th>
        <th>Delete</th>
        <th>Update</th>
      </tr>
      {
        apiData.map(data => (
          <tr key={data.id}>
            <td>{data.FirstName}</td>
            <td>{data.LastName}</td>
            <td>{data.Checked ? 'checked' : 'not checked'}</td>
            <td><button onClick={() => deleteUser(data.id)}>Delete</button></td>
            <td><button onClick={() => updateUser(data)}>Update</button></td>

          </tr>
        ))
      }


    </table>
  )
}

export default Read