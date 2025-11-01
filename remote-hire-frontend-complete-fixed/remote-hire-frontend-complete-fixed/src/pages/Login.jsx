import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { authLogin } from '../api'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [err,setErr] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try{
      const user = await authLogin({ email, password })
      if(user && user.email){
        localStorage.setItem('user', JSON.stringify(user))
        nav('/')
      } else setErr('Invalid credentials')
    }catch{ setErr('Login failed') }
  }

  return (
    <div className="row justify-content-center" data-aos="fade-up">
      <div className="col-md-6">
        <div className="card p-4">
          <h3 className="mb-3">Login</h3>
          {err && <div className="alert alert-danger">{err}</div>}
          <form onSubmit={submit}>
            <div className="mb-3"><label>Email</label><input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} /></div>
            <div className="mb-3"><label>Password</label><input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} /></div>
            <button className="btn btn-primary w-100">Login</button>
          </form>
        </div>
      </div>
    </div>
  )
}