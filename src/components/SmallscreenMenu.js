
import { useEffect,useState } from 'react';
import { Link } from 'react-router-dom'
// import axios from 'axios'


function SmallscreenMenu() {
  const [getUsermailz, setGetusermailz]=useState('')
  useEffect(()=>{
    var userEmail= localStorage.getItem('email');
    setGetusermailz(userEmail)
 
  },[])
     console.log(getUsermailz)
  


  
  return (
    <div style={styles.container}>
    <span>
        <Link to="/"> Home</Link>
    </span>
    
    <span>
    
    <Link  to="/userProfile" > Me </Link>
    </span>
    <span>
        <Link to="/ImageLoad">add</Link>
    </span>
    <span>
        <Link to="/search">Search</Link>
    </span>
    <span>
        <Link to="/message">Message</Link>
    </span>





    </div>
  )
}
 const styles={
  container:{
    backgroundColor:'#f4f4f4',
    display:'flex',
    justifyContent:'space-between',
    padding:'15px',
    
    marginRight:'5px',
    marginTop:'2px',
    textDecoration:'none',
    position:"fixed",
    bottom:"0",
    left:"0",
    width:"100%",
  }

 }
export default SmallscreenMenu