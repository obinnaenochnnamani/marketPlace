import React,{useEffect, useState} from 'react';
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
 
  const navigate = useNavigate();
const[avalableUserMsg, setAvailableUserMsg]=useState("")
const[avalableUserMail, setAvailableUserMail]=useState("")
const[isUserAvailable, setIsUserAvailable]=useState(false)
 
useEffect(()=>{
  var available_msg=localStorage.getItem("msg")
  var available_mail=localStorage.getItem("msgmail")
  // console.log(available_msg,available_mail)
  setAvailableUserMsg(available_msg)
  setAvailableUserMail(available_mail)
  setIsUserAvailable(true)

},[])

 
  const[isChecked, setIschecked]=useState(false)
  function handleCheckedBox(){
    setIschecked(prevState=>!prevState)
  }
  const [userInfo, setuserInfo] = useState({
    password: '',
    email: '',
  });
  const onChangeValue = (e) => {
    setuserInfo({
      ...userInfo,
      [e.target.name]:e.target.value
    });
  } 
  console.log(userInfo.email)
  console.log(userInfo.password)
  // Inserting a new user into the Database.
  const submitUser = async(event) => {
    try {
      event.preventDefault();
      event.persist();

      axios.post(`http://localhost/saleAppPhp/salogin.php`, { 
        userpassword: userInfo.password,
        useremail: userInfo.email,
      })
      
      .then(res => {
        console.log(res.data)
        console.log(res.data.success)
       
        if(res.data.success){
          console.log("true")
          window.localStorage.setItem('email', res.data.useremail);
          // var x=window.localStorage.getItem('email');
          console.log(res.data.useremail)
          // console.log(x);
        //  let mail= res.data.useremail;
          //  navigate(`/userhome/${mail}`)
          // navigate(`/userhome/${mail}`)
          navigate(`/`);
          
       
        } else{
          console.log("false")
           navigate('/login')
           alert("invalid Username or password")
           
        
           
        }

        
      })
    } catch (error) { throw error;}  
     
  };	

return (
<div style={styles.loginContainer}>



<form className="insertForm" onSubmit={submitUser} method="post" style={styles.formContainer}>
<h2> LogIn </h2>
<span style={styles.availableUser}>
{
 isUserAvailable?avalableUserMsg :""
}
</span>

  
<label htmlFor="_name">Email</label>
<input style={styles.inputField}
      type="email"
      id="_email"
      name="email"
      // value={isUserAvailable? avalableUserMail:""}
      onChange={onChangeValue}
      placeholder="Enter Email Address"
      autoComplete="off"
      

      required
    />
<br /><br />
<label htmlFor="_password">Password</label>
<input style={styles.passwordinputField}
      type={isChecked? "text": "password"}
      id="_password"
      name="password"
      onChange={onChangeValue}
      placeholder="Enter Password"
      autoComplete="off"
      
      required
    />

<span style={styles.showpassword}>
<input type="checkbox"  

name="showpassword"
checked={isChecked}
onChange={handleCheckedBox}
/>Show Password</span> 

<input type="submit" 
value="login" 
style={styles.submitbutton} 

/>
<span style={styles.forgottenpassword}>
  Forgotten Password?  
  <Link to='/forgottenpassword'> <i>click here</i></Link>
</span>
<span style={styles.register}>
  Don't have an account?  
  <Link to='/register'> <i>Register</i></Link>
</span>
</form>
</div>
);
};

const styles={
  loginContainer:{
    width:'100%',
    height:'100%',
    justifyContent:"space-evenly",
    cursor:'pointer',
    display:'flex',
    flexDirection:'row',
   
    flex:1,
    flexWrap:'wrap',
    backgroundColor:' #f2f2f2', // #b2b3e7  #e51a4c 
    

  }, 
  formContainer:{
    fontFamily:'arial',
    fontSize:'15pt',
    display:'flex',
    flexDirection:'column',
    backgroundColor:'#ffffff', //blue
    position:'relative',
    width:'320px',
    height:"400px",
    margin:'5px',
    marginTop:'10px',
    overflow:'auto',
    overflowX:'hidden',
    border:'0.5px solid #d7d7d7',
    padding:'20px',
    boxShadow:'3px 3px #c1c1c1'
  },
  inputField:{
    padding:'10px',
    cursor:'pointer',
    marginBottom:'30px',
  },
  passwordinputField:{
    padding:'10px',
    cursor:'pointer',
    marginBottom:'5px',
  },
  submitbutton:{
    padding:'10px',
    cursor:'pointer',
    backgroundColor:'green',
    color:'white',
    fontSize:'15pt',
    border:'none',


  },
   showpassword:{
    fontSize:'10pt',
    cursor:'pointer',
    marginBottom:'20px',
    
    textAlign:'start',
  },
  forgottenpassword:{
    marginTop:'14px',
    fontSize:'10pt',

  },
 
  register:{
    marginTop:'10px',
    fontSize:'10pt',

  },
  availableUser:{
    fontSize:'12pt',
    color:'red',
    marginBottom:'15px'
  },

}

export default Login;
