import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Jobs from './pages/Jobs'
import AdminCandidates from './pages/AdminCandidates'
import HRJobs from './pages/HRJobs'

export default function App(){
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Jobs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/candidates" element={<AdminCandidates />} />
          <Route path="/hr/jobs" element={<HRJobs />} />
        </Routes>
      </div>
    </>
  )
}