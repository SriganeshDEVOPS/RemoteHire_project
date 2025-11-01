import React,{useState} from 'react'
import { createJob } from '../api'

export default function HRJobs(){
  const [job,setJob]=useState({title:'',description:'',location:'',skills:'',posted_by:''})
  const [msg,setMsg]=useState('')
  const submit=async(e)=>{e.preventDefault();try{await createJob(job);setMsg('Job created');setJob({title:'',description:'',location:'',skills:'',posted_by:''})}catch{setMsg('Failed')}} 
  return(<div data-aos="fade-up"><div className="card p-4"><h4>Create Job</h4>{msg&&<div className="alert alert-info">{msg}</div>}
  <form onSubmit={submit}><div className="mb-3"><label>Title</label><input className="form-control" value={job.title} onChange={e=>setJob({...job,title:e.target.value})}/></div>
  <div className="mb-3"><label>Description</label><textarea className="form-control" value={job.description} onChange={e=>setJob({...job,description:e.target.value})}></textarea></div>
  <div className="mb-3"><label>Skills</label><input className="form-control" value={job.skills} onChange={e=>setJob({...job,skills:e.target.value})}/></div>
  <div className="mb-3"><label>Posted by</label><input className="form-control" value={job.posted_by} onChange={e=>setJob({...job,posted_by:e.target.value})}/></div>
  <button className="btn btn-primary">Create</button></form></div></div>)
}