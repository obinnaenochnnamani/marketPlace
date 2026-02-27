import React  from 'react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react';


// import { useNavigate } from 'react-router-dom';

import MenuBtn from './MenuBtn';


function Header() {
  
  const [logdetail, setLogdetail]= useState('');
  useEffect(()=>{
       var userLog= localStorage.getItem('email');
      
        setLogdetail(userLog)
      
       
  },[])
 
    

 

 
  // var userdetail= props.userId;
  // let navigate=useNavigate();
  
//  function logout(){

//   localStorage.removeItem('email');
//   localStorage.clear()
//   navigate(`/`);

//  }
//  const [auth, setAuth]=useState( ' ')
//  let navigate=useNavigate()
//  useEffect(()=>{
//   var auth=localStorage.getItem('email')
  
//   setAuth(auth)
//  },
//  [])
//  const LogOut=()=>{
//   localStorage.removeItem('email');
//   localStorage.clear()
//   navigate('/login')
//  }
  return (
    <div>
    <div className="headerContainer"> 
    {/* {
      logdetail
    } */}
        <div className='saleMenu'>
        <MenuBtn />
            <span className='sale'>
             
            <Link exact="true" to='/' >SaleApp</Link>

            </span>
            
        </div>
        <div className='loginSignUp'>
          {
              logdetail? <Link  to='/logout'>Logout</Link>: <Link  to='/login'>Login</Link>
          }
            
            

        </div>
      
        {/* Welcome: {auth} |<button onClick={LogOut}>LogOut</button> */}
         

      </div>
     


    </div>
  )
}

export default Header
