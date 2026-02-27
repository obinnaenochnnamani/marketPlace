import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

function Dashboard() {
    const [auth, setAuth]=useState( ' ')
    let navigate=useNavigate()
    useEffect(()=>{
        var auth=localStorage.getItem('email')
        
        setAuth(auth)
       },
       [])

    if(auth===null){
        navigate('/login')
      }
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard