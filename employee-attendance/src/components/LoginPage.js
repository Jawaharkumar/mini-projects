
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {

  const [UserName, setUserName] = useState('jawahar');
  const [Password, setPassword] = useState('4321');

  const navigate = useNavigate();

  const Enter = (event) => {
    event.preventDefault();

    console.log(UserName);
    console.log(Password);

    navigate("/CheckIn");
  };

  return (
    <div>
      <h2>LOGIN Page</h2>

      <form className="login" onSubmit={Enter}>

        <label>UserName:</label>

        <input type="text"
          value={UserName}
          onChange={event => setUserName(event.target.value)}
          placeholder="Enter username"
          required
        />

        <br /><br />

        <label>Password:</label>

        <input
          type="password"
          value={Password}
          onChange={event => setPassword(event.target.value)}
          placeholder="Enter pwd"
          required
        />

        <br /><br />

        <button type="submit">LOGIN</button>

        <button type="button">Forgot?</button>

      </form>
    </div>
  );
}

export default LoginPage;
