import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Register.css'

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    try {
      // Send the new user data to the backend register route
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password }) 
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        navigate('/');
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error("Error registering:", error);
      alert("Server error. Make sure your backend is running!");
    }
  };

  return (
    <form className="register-container" onSubmit={handleSubmit}>
      <h1>Create Account</h1>
      
      <input 
        type="text" 
        className="register-input"
        placeholder="Full Name" 
        value={name}
        onChange={(e) => setName(e.target.value)} 
        required
      />

      <input 
        type="email" 
        className="register-input"
        placeholder="Email Address" 
        value={email}
        onChange={(e) => setEmail(e.target.value)} 
        required
      />

      <input 
        type="password" 
        className="register-input"
        placeholder="Password" 
        value={password}
        onChange={(e) => setPassword(e.target.value)} 
        required
      />

      <button type="submit" className="register-button">
        Sign Up
      </button>

      <div className="login-link">
        Already have an account? <Link to="/">Log In</Link>
      </div>
    </form>
  )
}

export default Register