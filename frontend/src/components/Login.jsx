import React, { useState } from 'react'

import './Login.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function Login() {
  const navigate =useNavigate()
const [name,setname] = useState("")
const [pass,setPass] = useState("")

const submit = async (e) => {
  e.preventDefault()
  try {
    const response = await axios.post('http://localhost:3077/login', {
      name: name,
      password: pass,
    })

    if (response.status === 200) {
      alert(response.data.message)
      navigate('/')
    }
  } catch (error) {
    console.log(error.message)
  }
}


  return (
    <div className="login">
      <form action="">
        <div className="container">
          <h1>Login</h1>
          <div className="name">
            <label htmlFor="">Name</label>
            <input type="text" onChange={(e) => setname(e.target.value)} />
          </div>

          <div className="password">
            <label htmlFor="">Password</label>
            <input type="password" onChange={(e) => setPass(e.target.value)} />
          </div>
          <button onClick={submit}>Submit</button>
        </div>
      </form>
    </div>
  )
}

export default Login
