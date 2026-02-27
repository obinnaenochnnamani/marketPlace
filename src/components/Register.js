import React,{useState} from 'react';
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";




const Register = () => {
  const navigate = useNavigate();
  // const[password1, setPassword1] =  useState('')
   
  // const[password2, setPassword2] =  useState('')
 
 const[passwordinfo, setPasswordinfo]=useState(false)
  const[isChecked, setIschecked]=useState(false)
  function handleCheckedBox(){
    setIschecked(prevState=>!prevState)
  }
  const [userInfo, setuserInfo] = useState({
    surname:'',
    firstname:'',
    othername:'',
    street:'',
    city:'',
    country: '',
    com_password:'',
    password: '',
    email: '',

  });
  const onChangeValue = (e) => {
    setuserInfo({
      ...userInfo,
      [e.target.name]:e.target.value
    });
  } 
  console.log(userInfo.surname)
  console.log(userInfo.firstname)
  console.log(userInfo.othername)
  console.log(userInfo.email)
  console.log(userInfo.street)
  console.log(userInfo.city)
  console.log(userInfo.country)
  console.log(userInfo.password)
  console.log(userInfo.com_password)
  var p1= userInfo.password;
  var p2=userInfo.com_password;
  console.log( p1, p2)
  
  // setPassword1(userInfo.password)
  // setPassword2(userInfo.com_password)
 

  // Inserting a new user into the Database.
  const submitUser = async(event) => {
    
    try {
      event.preventDefault();
      event.persist();
      console.log( p1, p2)
      if(p1!==p2){
        setPasswordinfo(true)
        return;

      }

      axios.post(`http://localhost/saleAppPhp/saregister.php`, { 
        userpassword: userInfo.password,
        useremail: userInfo.email,
        usercity: userInfo.city,
        usercountry: userInfo.country,
        usersurname: userInfo.surname,
        userfirstname: userInfo.firstname,
        userothername: userInfo.othername,
        userstreet:userInfo.street,
      })
      
      .then(res => {
        var a= res.data
        var c=res.data.useremail
        console.log(a)
        console.log(c)
        console.log(res.data.insertid)
       if(res.data.useravailablesuccess){
        
        console.log("Account already exist")
        console.log(res.data.useravailable)
       localStorage.setItem("msg", "Have an Account logIn")
       localStorage.setItem('msgmail',res.data.useremail )
       navigate('/login')
        console.log( c," have an account")
        // alert("You already have an account")
        
        

       }
        if(res.data.success){
          console.log("true")
          window.localStorage.setItem('email', res.data.useremail);
          // var x=window.localStorage.getItem('email');
          console.log(res.data.useremail)
          
          // console.log(x);
        //  let mail= res.data.useremail;
          //  navigate(`/userhome/${mail}`)
          // navigate(`/userhome/${mail}`)
          // navigate(`/`);
          
       
        } else{
          console.log("false")
          //  navigate('/login')
           alert("Could not register")

           
        
           
        }

        
      })
    } catch (error) { throw error;}  
     
  };	

return (

<div style={styles.loginContainer}>



<form className="insertForm" onSubmit={submitUser} method="post"
style={styles.formContainer}>
<h2 style={styles.register}> Register</h2>


  
<label htmlFor="_surname">Surname</label>
<input style={styles.inputField}
      type="text"
      id="_surname"
      name="surname"
      onChange={onChangeValue}
      placeholder="Enter Surname"
      autoComplete="off"

      required
    />

<label htmlFor="_firstName">First Name</label>
<input style={styles.inputField}
      type="text"
      id="_firstname"
      name="firstname"
      onChange={onChangeValue}
      placeholder="Enter First Name"
      autoComplete="off"

      required
    />
<br /><br />
<label htmlFor="_othername">Other Name</label>
<input style={styles.inputField}
      type="text"
      id="_othername"
      name="othername"
      onChange={onChangeValue}
      placeholder="Enter Other Name"
      autoComplete="off"

     
    />

<label htmlFor="_email">Email</label>
<input style={styles.inputField}
      type="email"
      id="_email"
      name="email"
      onChange={onChangeValue}
      placeholder="Enter Email"
      autoComplete="off"

      required
    />

<label htmlFor="_street">Street</label>
<input style={styles.inputField}
      type="text"
      id="_street"
      name="street"
      onChange={onChangeValue}
      placeholder="Enter Street"
      autoComplete="off"

      required
    />

<label htmlFor="_city">City</label>
<input style={styles.inputField}
      type="text"
      id="_city"
      name="city"
      onChange={onChangeValue}
      placeholder="Enter City"
      autoComplete="off"

      required
    />

<label htmlFor="_country">Country</label>
<input style={styles.inputField}
      type="text"
      id="_country"
      name="country"
      onChange={onChangeValue}
      placeholder="Enter Country"
      autoComplete="off"

      required
    />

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
   
    <label htmlFor="_compassword">Confirm Password</label>
<input style={styles.passwordinputField}
      type={isChecked? "text": "password"}
      id="_com_password"
      name="com_password"
      onChange={onChangeValue}
      placeholder="Enter Password"
      autoComplete="off"
      
      required
    />

{
  passwordinfo? <span style={styles.wrongPW}>PASSWORD NOT MATCH</span> : ""
}

<span style={styles.showpassword}>
<input type="checkbox"  

name="showpassword"
checked={isChecked}
onChange={handleCheckedBox}
/>{isChecked? "Hide Password" : 'Show Password'}</span> 

<input type="submit" 
value="Register" 
style={styles.submitbutton} 

/>

<span style={styles.haveAcct}>
 Have an account?  
  <Link to='/login'> <i>login</i></Link>
</span>
</form>
{/* {
  password1!==password2?alert("Password not match"):" " 
} */}

</div>

);
};

const styles={
  loginContainer:{
    width:'100%',
    height:'100%',
    justifyContent:"center",
    cursor:'pointer',
    display:'flex',
    allignItems:'center',
   
    flex:1,
  
    backgroundColor:' #f2f2f2', // #b2b3e7  #e51a4c 
    

  }, 
  formContainer:{
    fontFamily:'arial',
    fontSize:'15pt',
    display:'flex',
    flexDirection:'column',
    backgroundColor:'#ffffff', //blue
    // position:'relative',
    width:'320px',
  
    margin:'5px',
    marginTop:'10px',
    // overflow:'auto',
    // overflowX:'hidden',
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
 
 
  register:{
    marginTop:'10px',
    color:'green',

  },
  haveAcct:{
    color:"blue",
    fontSize:"10pt",
    marginTop:"10px",
  },
  wrongPW:{
    color:"red",
    fontSize:"8pt",
    margin:"10px",
  },
 

}

export default Register;
