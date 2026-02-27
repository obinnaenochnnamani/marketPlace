import React,{useEffect, useState} from 'react';
import axios from 'axios';


function UploadItemPicture() {
    
  const [userEmail, setUserEmail]= useState("")
  useEffect(()=>{
    var userid=window.localStorage.getItem('email')
    setUserEmail(userid)
  },[])
   
    const [userInfo, setuserInfo] = useState({
      fileToUpload:'',
      
    
  
    });
    const onChangeValue = (e) => {
      setuserInfo({
        ...userInfo,
        [e.target.name]:e.target.value
      });
    } 
    console.log(userInfo.fileToUpload)
    console.log(userEmail)
    
    
    
    // setPassword1(userInfo.password)
    // setPassword2(userInfo.com_password)
   
  
    // Inserting a new user into the Database.
    const submitUser = async(event) => {
      
      try {
        event.preventDefault();
        event.persist();
       
  
        axios.post(`http://localhost/saleAppPhp/saUploadImageBranch.php`, { 
          userfileToUpload:userInfo.fileToUpload,
          useremail:userEmail
          
        })
        
        .then(res => {
          
        
          if(res.data.success){
            console.log("true")
            window.localStorage.setItem('email', res.data.useremail);
            // var x=window.localStorage.getItem('email');
            console.log(res.data.insertid)
            console.log(res.data.success)
            console.log(res.data.successMsg)
            
            
            // console.log(x);
          //  let mail= res.data.useremail;
            //  navigate(`/userhome/${mail}`)
            // navigate(`/userhome/${mail}`)
            // navigate(`/`);
            
         
          } else{
            console.log("false")
            //  navigate('/login')
             alert("Could not Upload Image")
             console.log(res.data.msg)
  
             
          
             
          }
  
          
        })
      } catch (error) { throw error;}  
       
    };	
  
  return (
  
  <div style={styles.loginContainer}>
  
  
  
  <form
   className="insertForm" 
   onSubmit={submitUser} 
   method="post"
   encType="multipart/form-data"
  >
  <h2 style={styles.register}> Upload Item Picture</h2>
  
  
    
  <label htmlFor="_itemtoUpload">Item Picture</label>
  <input style={styles.inputField}
        type="file"
        id="_itemtoUpload"
        name="fileToUpload"
       
        onChange={onChangeValue}
        
        value={userInfo.fileToUpload}
  
        required
      />


   <input type="submit" 
  value="Upload" 
  style={styles.submitbutton} 
  
  />
  
 
  </form>
 
  
  </div>
  
  );
  };
  
  const styles={
    textbox:{
        padding:'10px',
        cursor:'pointer',
        marginBottom:'30px',
        height:"50px",
    },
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



export default UploadItemPicture