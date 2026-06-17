import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password }) 
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        navigate('/dashboard'); 
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error("Error logging in:", error);
      alert("Server error. Make sure your backend is running!");
    }
  };

  return (
    <form className="login-container" onSubmit={handleSubmit}>
      <h1>RentRoll Login</h1>
      
      <input 
        type="email" 
        className="login-input"
        placeholder="Enter your email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)} 
        required
      />

      <input 
        type="password" 
        className="login-input"
        placeholder="Enter your password" 
        value={password}
        onChange={(e) => setPassword(e.target.value)} 
        required
      />
      <button type="submit" className="login-button">
        Log In
      </button>
       <div className="login-link" style={{marginTop: '20px', fontSize: '14px', color: '#666'}}>
        Don't have an account? <Link to="/register" style={{color: '#007bff', textDecoration: 'none', fontWeight: 'bold'}}>Sign Up</Link>
      </div>
    </form>
  )
}

export default Login