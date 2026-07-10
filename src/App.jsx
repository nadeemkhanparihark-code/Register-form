import "./App.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import logo from "./assets/logo.png";
function App() {
  const[showPassword, setShowPassword]= useState(false);
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const handleLogin=()=>{
   if (email.trim()===""||password.trim()===""){
    alert("Please enter email and password");
    return;
   }
   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if (!emailPattern.test(email)) {
    alert("Please enter a valid email address");
    return;
   }
   if (password.length < 8) {
    alert("Password must be at least 8 characters long");
    return;
   }
   const validEmail ="nadeemtest@gmail.com";
   const validPassword="12345678";
   if (email !== validEmail &&  password !== validPassword) {
     alert("Invalid email or password");
     return;
   }
   if (email !== validEmail) {
     alert("Invalid email");
     return;
   }
   if (password !== validPassword) {
     alert("Invalid password");
     return;
   }
   alert("Login successful");
   console.log("Email",email);
   console.log("Password",password);
  };

  return(
   <section>
    <div className="card">
      <div className="hero">
        <div className="wave"> 

        </div>
      </div>
      <div className="form">
    <img src={logo} alt="Logo" className="logo" />
 
         <p className="login-text">Login To your account</p>
        <div className="divider">
           <span>OR</span></div>
        <div className="inputs">
          <input type="email" placeholder="Email" 
          name="email" id="email"
          value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <div className="password-box">
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password" name="password" id="password" value={password} onChange={(e)=>setPassword((e.target.value))}
  />

  <span
    className="eye-icon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>
        </div>
        <button className="login-btn"
        onClick={handleLogin}>Login</button>
              <div className="socials">
          <button>Sign in with Google</button>
       
        </div>
        <div className="options">
  <label>
    <input type="checkbox" />
    Remember me
  </label>

  <a href="#">Forgot Password?</a>
</div>

<p className="signup-text">
  Don't have an account? <a href="#">Sign Up</a>
</p>
       
      </div>
    </div>

   </section>
  );
}

export default App