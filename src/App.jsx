import React from 'react'
import Header from './pages/header/Header'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/dashboard/Dashboard'
import NoPageFound from './pages/notpagefound/NoPageFound'
import PostUser from './pages/EMPLOYEE/PostUser'
import UpdateUser from './pages/EMPLOYEE/UpdateUser'
import Login from './pages/login/Login'
import Register from './pages/register/Register'

function App() {
  return (
    <>
      <Header />

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee" element={<PostUser />} />
          <Route path="/employee/:id" element={<UpdateUser />} />
          <Route path="*" element={<NoPageFound />} />
        </Routes>
      </div>
    </>
  )
}

export default App