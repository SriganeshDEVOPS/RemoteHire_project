import React,{useEffect,useState} from 'react'
import { fetchJobs } from '../api'

export default function Jobs(){
  const [jobs,setJobs]=useState([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{(async()=>{try{setJobs(await fetchJobs())}catch(e){console.error(e)}finally{setLoading(false)}})()},[])
  return(<>
    <div className="header-hero" data-aos="zoom-in">
      <h2>Find remote jobs — apply in seconds</h2><p className="small-muted">Browse openings posted by HR.</p>
    </div>
    {loading?<div>Loading...</div>:<div className="row g-3">
      {jobs.map(job=>(<div className="col-md-6" key={job.id} data-aos="fade-up">
        <div className="card p-3 card-animated"><h5>{job.title}</h5><p>{job.description}</p><button className="btn btn-outline-primary btn-sm" onClick={()=>alert('Apply flow not implemented in scaffold')}>Apply</button></div>
      </div>))}
    </div>}
  </>)
}