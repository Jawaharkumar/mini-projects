
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {

  const [UserName, setUserName] = useState('');
  const [Password, setPassword] = useState('');

  const navigate = useNavigate();

  const Enter = (event) => {
    event.preventDefault();
    const correctUserName = "offical";
    const correctPassword = "321";
    UserName === correctUserName && Password === correctPassword ? navigate("/EmpDetails") : alert("invalid");
  };

  return (
    <div>
      <form className="login" onSubmit={Enter}>
        <h2 className="heading">LOGIN PAGE</h2><br/>
        <label className='lab'>Username:</label><br />
        <input className="useNam" type="text"
          value={UserName}
          onChange={event => setUserName(event.target.value)}
          placeholder="Enter username" autoFocus
          required
        /> <br /><br />
        <label className='lab1'>Password:</label><br />
        <input className='pwd'
          type="password"
          value={Password}
          onChange={event => setPassword(event.target.value)}
          placeholder="Enter pwd"
          required
        /><br /><br />

        <button className="btnlogin" type="submit">LOGIN</button>

        <button className="forgetbtn" type="button">Forgot?</button>

      </form>
    </div>
  );
}

export default LoginPage;
