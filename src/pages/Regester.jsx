import React, { useState } from 'react'
import { register } from '../utils/Auth'
function Regester() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    register(username,email,password)
    window.location.href="/login"
  }
  return (
    <div className='Login'>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input
          type="Email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className='submit' type="submit">Regester</button>
      </form>
      <p>You have a account <a href="/login">Login</a>  </p>
    </div>
  )
}

export default Regester