import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
   const [Email, setEmail] = useState('');
  const [UserName, setUserName] = useState('');
  const [Password, setPassword] = useState('');

  const navigate = useNavigate();
  const RegEnter =(event) =>{
    event.preventDefault();
        const UserDetails = {
      Email,
      UserName,
      Password
    };
    console.log("UserDetails",UserDetails);
     navigate("/LoginPage");
  }
  return (
    <div>

      <form className='register-form' onSubmit={RegEnter}>

        <h2 className='reghead'>Register</h2>

        <label className='reg-lab'>Email:</label><br/>
        <input  className='reg-in' 
        type="Email"
        value={Email} 
        onChange={event=> setEmail(event.target.value)}
        placeholder='Enter Emailid' required  autoFocus /><br /><br/>

        <label className='reg-userName'>Username:</label><br />
        <input className="reg-usein" type="text"
          value={UserName}
          onChange={event => setUserName(event.target.value)}
          placeholder="Enter username"
          required
        /> <br /><br />
        <label className='reg-pass'>Password:</label><br />
        <input className='reg-pwd'
          type="password"
          value={Password}
          onChange={event => setPassword(event.target.value)}
          placeholder="Enter pwd"
          required
        /><br /><br />

        <button type="submit">REGISTER</button>
      </form>
    </div>
  )
}

export default Register;
