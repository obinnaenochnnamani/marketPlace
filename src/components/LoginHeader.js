import React from 'react'
import { Link } from 'react-router-dom'



function LoginHeader() {
 
  return (
    <div>
    <div className="headerContainer"> 
        <div className='saleMenu'>
        
            <span className='sale'>
             
            <Link exact="true" to='/' >SaleApp</Link>

            </span>
            
        </div>
        <div className='loginSignUp'>
            <Link  to='/login'>Login</Link>
            

        </div>
      </div>
     


    </div>
  )
}

export default LoginHeader
