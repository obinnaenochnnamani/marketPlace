import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function Logout() {
  var navigate= useNavigate();
  useEffect(()=>{

    localStorage.removeItem('email');
    localStorage.clear()
    
    navigate(`/`);
  },[navigate])
    

  return (
    <div>  log out page</div>
    
  )
}

export default Logout