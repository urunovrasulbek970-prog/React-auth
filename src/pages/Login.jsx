import React, { useState } from 'react'
import { login } from '../utils/Auth'

function Login({ setIsLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(1);
    login(username,password)
  }

  return (
    <div className='Login'>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className='submit' type="submit">Login</button>
      </form>
      <p>Do you have a account? <a href="/register">Register</a></p>
    </div>
  )
}

export default Login