import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import image1 from '../dco/components/images/DA2.png';

function LoginPage() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    navigate("/Dco/Home")
  }

  return (
    <div className='card p-4' style={{ maxWidth: '400px', margin: '50px auto', color: '#333', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
      <form>
        <div className='col'>
          <div className="row-auto text-center">
            <img src={image1} alt="description" className='imageDa' />
          </div>
          <div className="row-auto text-center mb-4 fw-bold fs-4">
            <span>Integrated Laboratories Management System</span>
          </div>
        </div>
        <label>Username</label>
        <input type='text' value={email} onChange={e => setEmail(e.target.value)}  className='form-control mb-4'></input>
        <label>Password</label>
        <input type='password' value={password} onChange={e => setPassword(e.target.value)}  className='form-control mb-4'></input>

        <button type='button' onClick={handleLogin} className='btn btn-primary w-100 mb-4'>
          Login
        </button>
        {error && <div style={{ color: 'red' }}>{error}</div>}
      </form>
    </div>
  )
}

export default LoginPage