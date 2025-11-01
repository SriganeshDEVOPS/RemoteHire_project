import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { authRegister } from '../api'

export default function Register(){
  const [payload,setPayload]=useState({email:'',password:'',full_name:'',role:'candidate'})
  const [msg,setMsg]=useState('')
  const nav=useNavigate()
  const submit=async(e)=>{
    e.preventDefault()
    try{await authRegister(payload);setMsg('Registered successfully');setTimeout(()=>nav('/login'),900)}catch{setMsg('Failed')}
  }
  return(
    <div className="row justify-content-center" data-aos="fade-up">
      <div className="col-md-7">
        <div className="card p-4">
          <h3 className="mb-3">Register</h3>
          {msg&&<div className="alert alert-info">{msg}</div>}
          <form onSubmit={submit}>
            <div className="row">
              <div className="col-md-6 mb-3"><label>Full name</label><input className="form-control" value={payload.full_name} onChange={e=>setPayload({...payload,full_name:e.target.value})}/></div>
              <div className="col-md-6 mb-3"><label>Role</label><select className="form-select" value={payload.role} onChange={e=>setPayload({...payload,role:e.target.value})}><option value="candidate">Candidate</option><option value="hr">HR</option><option value="admin">Admin</option></select></div>
            </div>
            <div className="mb-3"><label>Email</label><input className="form-control" value={payload.email} onChange={e=>setPayload({...payload,email:e.target.value})}/></div>
            <div className="mb-3"><label>Password</label><input type="password" className="form-control" value={payload.password} onChange={e=>setPayload({...payload,password:e.target.value})}/></div>
            <button className="btn btn-success">Create account</button>
          </form>
        </div>
      </div>
    </div>
  )
}