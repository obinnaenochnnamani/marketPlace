import React from 'react'


import { Link } from 'react-router-dom'

// import { useNavigate } from 'react-router-dom';



function UserHeader() {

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
        <div className='saleMenu'>
       
            <span className='sale'>
             
            <Link exact="true" to='/' >SaleApp</Link>

            </span>
            
        </div>
        <div className='loginSignUp'>
            <Link  to='/login'>propixs</Link>
            

        </div>
      
        {/* Welcome: {auth} |<button onClick={LogOut}>LogOut</button> */}
      </div>
     


    </div>
  )
}

export default UserHeader
