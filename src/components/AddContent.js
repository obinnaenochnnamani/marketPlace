import React,{useEffect, useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function AddContent(props) {
  const navigate = useNavigate();
  const [userEmail, setUserEmail]= useState("")
  // const[userItemPicture, setUserItemPicture]=useState("")
 
  var saleItemImage= props.itemImageName
  // setUserItemPicture(saleItemImage)
  console.log(saleItemImage)
 


  useEffect(()=>{
    var userid=window.localStorage.getItem('email')
    setUserEmail(userid)
  },[])
   
    const [userInfo, setuserInfo] = useState({
      itemname:'',
      description:'',
      category:'',
      currency:'',
      price:'',
    
  
    });
    const onChangeValue = (e) => {
      setuserInfo({
        ...userInfo,
        [e.target.name]:e.target.value
      });
    } 
    console.log(userInfo.description)
    console.log(userInfo.itemname)
    console.log(userInfo.category)
    console.log(userInfo.currency)
    
    console.log(userInfo.price)
    console.log(userEmail)
    
    
    // setPassword1(userInfo.password)
    // setPassword2(userInfo.com_password)
   
  
    // Inserting a new user into the Database.
    const submitUser = async(event) => {
      
      try {
        event.preventDefault();
        event.persist();
       
  
        axios.post(`http://localhost/saleAppPhp/addContentBranch.php`, { 
          useritemdescription: userInfo.description,
          useritemname:userInfo.itemname,
          usercategory: userInfo.category,
          usercurrency: userInfo.currency,
        
          userprice: userInfo.price,
          useremail:userEmail,
          pictureName:saleItemImage
          
        })
        
        .then(res => {
          
        
          if(res.data.success){
            console.log("true")
            window.localStorage.setItem('email', res.data.useremail);
            // var x=window.localStorage.getItem('email');
            console.log(res.data.insertMsg)
            console.log(res.data.success)
            if(res.data.success){
              // navigate(`/addItemPictureComponent`);
              navigate(`/`);

            }
            // console.log(x);
          //  let mail= res.data.useremail;
            //  navigate(`/userhome/${mail}`)
            // navigate(`/userhome/${mail}`)
            // navigate(`/`);
            
         
          } else{
            console.log("false")
            //  navigate('/login')
             alert("Could not add")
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
   
  style={styles.formContainer}
  >
  <h2 style={styles.register}> Add Item</h2>
  
  
    
  <label htmlFor="_itemname">Item Name</label>
  <input style={styles.inputField}
        type="text"
        id="_itemname"
        name="itemname"
        onChange={onChangeValue}
        placeholder="Enter Item Name"
        autoComplete="off"
        value={userInfo.itemname}
  
        required
      />

<label htmlFor="_category">Category</label>
  <select style={styles.inputField}
       
        id="_category"
        name="category"
        onChange={onChangeValue}
        placeholder="Enter First Name"
        autoComplete="off"
        value={userInfo.category}
        required
        >
             <option value="">-- Choose Category --</option>
            <option value="phone">Phone</option>
            <option value="tv">TV</option>
            <option value="funiture">Funiture</option>
      </select>
      
      <label htmlFor="_currency">Currency</label>
      <select style={styles.inputField}
       
        id="_currency"
        name="currency"
        onChange={onChangeValue}
       
        autoComplete="off"
        value={userInfo.currency}
        required
        >
             <option value="">-- Choose currency --</option>
            <option value="USD">US Dollars</option>
            <option value="Naira">Naira</option>
            <option value="Euro">Euro</option>
            <option value="Yern">Yern</option>
      </select>
      <label htmlFor="_price">Price</label>
  <input style={styles.inputField}
        type="number"
        id="_price"
        name="price"
        onChange={onChangeValue}
        placeholder="Enter Price"
        autoComplete="off"
        value={userInfo.price}
  
        required
      />
    
     

     
<label htmlFor="_description">Description</label>
  <textarea style={styles.textbox}
  
        id="_description"
        name="description"
        onChange={onChangeValue}
        value={userInfo.description}
        autoComplete="off"
        placeholder="Write Description..."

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

export default AddContent