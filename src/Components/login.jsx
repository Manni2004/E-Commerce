import React from 'react'
import './Login.css'
const Login = () => {
  return (
    <>
         <h1>Login Page</h1>
      <div className='login'>
    <label htmlFor="username">Username:</label>
    <input type="text" id="username" />
    <label htmlFor="password">Password:</label>
    <input type="password" id="password" />
    <button className='color-btn'>Login</button>
    </div>

    </>
  )
}

export default Login
