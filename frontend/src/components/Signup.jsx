import React, { useState } from 'react'
import axios from 'axios'
import './Signup.css'
import { useNavigate } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate()

  const [name, setname] = useState('')
  const [pass, setPass] = useState('')

  async function submit(e) {
    e.preventDefault()
    // console.log("name:",name);
    // console.log('password:', pass)
    try {
      const response = await axios.post('http://localhost:3077/', {
        name: name,
        password: pass,
      })
      if (response.status === 200) {
        alert(response.data.message)
        navigate('/login')
      }
    } catch (error) {
      console.log(error.message)
    }
  }

  return (
    <div className="signup">
      <form action="">
        <div className="coat">
          <h1>Sign Up</h1>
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

export default Signup
