import React, {useEffect,useState} from 'react';
import axios from 'axios';
import {Link } from "react-router-dom";
import { useNavigate, useParams } from "react-router-dom";

// import { useNavigate } from 'react-router-dom';

function UserHome() {
    let params = useParams();
    console.log(params)
    let navigate = useNavigate();
    const [showp, setshowp]=useState(" ")
   
    useEffect(()=>{
      
      edituserlist(params);
    }, []);
     
    
    const edituserlist = async (ids) => {
      
        try {
          axios.post(`http://localhost/saleAppPhp/sauserdatail.php`, { 
            userids: ids,
            
          })
          .then(res => {
           
           
            
          })
        } catch (error) { throw error;}    
      }





    const [windowWidth, setWindowWidth]= React.useState(window.innerWidth);
    React.useEffect(()=>{
      function watchWidth(){
        setWindowWidth(window.innerWidth)
      }
      window.addEventListener("resize", watchWidth)
      return function(){
        window.removeEventListener("resize", watchWidth)
      }
    }, [])

        // const [auth, setauth]=useState('');
// let navigate= useNavigate();
  useEffect( () => {
    // var auth=localStorage.getItem('email')
    // console.log(auth)
    // setauth(auth);
    window.scrollTo(0, 20);
    alluser();	
  }, []); 
  // if(auth===null){
  //   navigate('/login');
  // }

  const [isuser, setuser] = useState([]);
  const alluser = async (ids) => {
    try {
      axios.get(`http://localhost/saleAppPhp/sahome.php`)
      .then(res => {
        console.log(res.data.cardlist.carddata)
        setuser(res.data.cardlist.carddata);
      })
    } catch (error) { throw error;}    
  }


  return (
    <div>
      {
        showp
      }
    <div className="headerContainer"> 
        <div className='saleMenu'>
       
            <span className='sale'>
             
            <Link exact="true" to='/' >SaleApp</Link>

            </span>
            
        </div>
        <div className='loginSignUp'>
            <Link  to='/userDetail'>Profile Pix</Link>
            

        </div>
      
        {/* Welcome: {auth} |<button onClick={LogOut}>LogOut</button> */}
      </div>
      <div style={styles.cardsContainer}>

{isuser.map((item,index)=>(
<div className="list" key={item.cardid} style={styles.EachUserCardContainer}>

<span style={styles.pixNameThreeDot}>
     <span style={styles.pixName}>
         <span style={styles.Userpix}>
             <img src={`../imgF/${item.propicture}`} alt='profile_pix'
              style={styles.UserProfilePix}
             /></span>
         <span style={styles.UserNameLocation}> {item.f_name} {item.o_name} {item.s_name}<br/>
         <i style={styles.UserLocation}> {item.street} {item.city} {item.country}</i></span>
      </span>
      <span style={styles.threeDot}>...</span>

     </span>
     <span style={styles.discription}>
         <p>
         {item.description}

         
         </p>
     </span>
     <span style={styles.userItem}>
         <p>
           
                 <img src={`../imgF/${item.picture}`} alt='profile_pix'
                 style={styles.UserItemPix}
                 
                />
            
         </p>
     </span>
     <span  style={styles.priceLocation}>
         
         <span style={styles.priceStyle}>${item.price}</span>
         
         <Link  to={`seller/${item.cardid}`} className="btn default-btn"> 
         <span style={styles.buy}>Contact Seller</span>
          </Link>
         
     </span>



{/* <p>id: {item.cardid}</p>
<p>Description: {item.description}</p>
<p>Picture: {item.picture}</p>
<p>Price: {item.price}</p>
<p>first name: {item.f_name}</p>
<p>other name: {item.o_name}</p>
<p>surname: {item.s_name}</p>
<p>Profile Picture: {item.propicture}</p>
<p>street: {item.street}</p>
<p>city: {item.city}</p>
<p>country: {item.country}</p> */}



</div>
))}
</div>
<div>

<h1> window width: {windowWidth}</h1>
<div>{windowWidth > 454 ?"bigger" : 
<span style={styles.userMenuContainer}>
   <span>
        Home
    </span>
    <span>
        Me
    </span>
    <span>
        Add
    </span>
    <span>
        Search
    </span>
    <span style={styles.message}>
        Message
    </span>
</span>}</div>
{
windowWidth
}
</div>
      
    


    </div>
  )
}

const styles={
  message:{
    marginRight:"10px",

  },
    userMenuContainer:{
       
        
       borderTop:"1px solid #c4c4c4",
       cursor:"pointer",
        // alignItems:"flex-end",
        // justifyContent:"flex-end",
        zIndex:1,
        position:"fixed",
        bottom:"0%",
       padding:"15px",
        backgroundColor:'#f3f3f3', //#f3c4e5
        width:'100%',
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',

    },
    cardsContainer:{
      width:'100%',
      justifyContent:"space-evenly",
      cursor:'pointer',
      display:'flex',
      flexDirection:'row',
     
      flex:1,
      flexWrap:'wrap',
      backgroundColor:' #f2f2f2', // #b2b3e7  #e51a4c 
      
    },
    buy:{
      backgroundColor:'blue', //#d7d7e7
      padding:'5px',
      borderRadius:'3px',
      paddingLeft:'10px',
      paddingRight:'10px',
      color:'white'
  },
      comment:{
          backgroundColor:'#d7d7e7', /*#d7d7e7 */
          padding:'5px',
          borderRadius:'3px',
          paddingLeft:'10px',
          paddingRight:'10px',
      },
      like:{
          backgroundColor:'#d7d7e7',
          padding:'5px',
          borderRadius:'3px',
          paddingLeft:'10px',
          paddingRight:'10px',
  
      },
      locationStyle:{
          backgroundColor:'#d7d7e7',
          padding:'5px',
          borderRadius:'3px',
          paddingLeft:'10px',
          paddingRight:'10px',
  
      },
      priceStyle:{
          backgroundColor:'gold', //#d7d7e7
          padding:'5px',
          borderRadius:'3px',
          paddingLeft:'10px',
          paddingRight:'10px',
          color:' white',
      },
      priceLocation:{
          backgroundColor:'#f4f4f4',
          display:'flex',
          justifyContent:'space-between',
          padding:'15px',
          marginLeft:'5px',
          marginRight:'5px',
          marginTop:'2px',
  
      },
     
      UserItemPix:{
          height:'240px',
          width:'96%',
          borderRadius:'5px',
          margin:'5px',
         
         
  
      },
      userItem:{
          backgroundColor:'#f2f2f2', //#f2c3c4
          height:'250px',
          width:'97%',
          margin:'5px',
          overflow:'auto',
          overflowY:'hidden',
         
         
  
      },
      discription:{
          backgroundColor:"#f2f2f2",
          width:'93%',
          height:'100px',
          marginTop:'3px',
          marginLeft:'5px',
          marginRigt: '5px',
          padding:'7px',
          borderRadius:'6px 6px 0px 0px',
          overflow:'auto',
          overflowX:'hidden',
         
  
      },
      UserLocation:{
          fontSize:'11pt',
          color:'#c4c4c4', //'#c7c7f7
  
      },
      UserNameLocation:{
          marginTop:'8px',
          color:'#000',
          fontSize:'15pt',
      },
      UserProfilePix:{
          height:'60px',
          width:'60px',
          borderRadius:'50%',
          marginTop:'4px',
          border:'1px solid #c2c2c2',
      },
      Userpix:{
          marginRight:'5px',
          marginLeft:'2px',
  
      },
      EachUserCardContainer:{
        display:'flex',
        flexDirection:'column',
        backgroundColor:'#ffffff', //blue
        position:'relative',
        width:'320px',
        height:"520px",
        margin:'5px',
        marginTop:'10px',
        overflow:'auto',
        overflowX:'hidden',
        border:'0.5px solid #d7d7d7',
        padding:'2px',
        boxShadow:'3px 3px #c1c1c1'
      },
      pixName:{
          backgroundColor:'#ffffff', //#f6f6e5
          display:'flex',
          flexDirection:'row',
          width:'80%',
          height:'70px',
          margin:'2px',
          
      },
      pixNameThreeDot:{
          backgroundColor:'#ffffff', //#f3c4e5
          width:'100%',
          display:'flex',
          flexDirection:'row',
          justifyContent:'space-between',
  
      },
      threeDot:{
          marginRight: '4px',
          fontSize: '14pt',
  
      }
    
  }
  

export default UserHome