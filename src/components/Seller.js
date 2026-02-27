import React, {  useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
// import MessageComp from './MessageComp'



function Seller() {
  const [salerid, setSalerid] = useState("")
  const [buyerID, setBuyerID]= useState("")
  
  const [buyerMsg, setBuyerMsg]= useState({
    buyersMsg:"",
  })
  
  
  useEffect(()=>{
   var buyersID= window.localStorage.getItem('email')
    setBuyerID(buyersID)
  },[])
 useEffect(()=>{
  // handleGetPrevMsg();
handleSellersID();
 },[])
 
//  useEffect(()=>{
//  handleGetPrevMsg();
//  },[])
      
 const params=useParams();
 const itemTobuyID= params.itemid
 const salerids= params.salerid
 console.log(salerids)
 console.log(itemTobuyID)
// setItemsID(itemTobuyID)

const handleSellersID=async(event)=>{
  try{
    axios.post(`http://localhost/saleAppPhp/getSellersID.php`,{
      itemzIDs:itemTobuyID
    })
    .then(res=>{
      console.log(res.data.addingReplys)
      setSalerid(res.data.addingReplys)
    })
  }catch(error) {throw error;}
 }

 const handleGetPrevMsg=async(event)=>{
  try{
   
    axios.post(`http://localhost/saleAppPhp/prevMsg.php`,{

            
            buyerzID:buyerID,
            itemzID:itemTobuyID
    }).then(res=>{
        
        
        console.log(res.data.addingReplys)
       
        console.log(res.data.msg_list.msg_data)
        
        
        
        
    })
  } catch(error) {throw error;}
 

}


handleGetPrevMsg();
const handleChange=(event)=>{
  setBuyerMsg(prevMsg=>{
    return {
      ...prevMsg,
      [event.target.name]: event.target.value
    }
  })
}

const handleSubmit=async(event)=>{
  try{
    event.preventDefault(); 
      
    event.persist();
    axios.post(`http://localhost/saleAppPhp/buyerMsg.php`,{

            buyerzTxt:buyerMsg.buyersMsg,
            buyerzID:buyerID,
            itemzID:itemTobuyID
    }).then(res=>{
        
        
        console.log(res.data.addingReply)
       
       
       
        
        
        
        
    })
  } catch(error) {throw error;}
 

}

console.log(buyerMsg.buyersMsg)
console.log(buyerID)
  return (
    <div style={styles.container}>
      <h3>Seller</h3>
     {
      salerid
     }
     {
      buyerID
     }
      <div style={styles.containerItems}>
        <span>buyers pics</span>
        <span>buyers Message</span>
        <span>sallers  pics</span>
        <span>buyers msg</span>
        <form onSubmit={handleSubmit} >
        <textarea  style={styles.textarea}
          name="buyersMsg"  
          onChange={handleChange}
          value={buyerMsg.buyersMsg}
          placeholder="Type Message"
          
          />
          <input 
          type="submit" value="Message"
           />
        </form>
          
          
        
        
      </div>
    
    
    
    </div>
  )
}
const styles={
container:{
  width:'100%',
  justifyContent:"center",
  cursor:'pointer',
  display:'flex',
  flexDirection:'column',
  alignItems:"center",
 
  flex:1,
  
  backgroundColor:' #f2f2f2', 


},
containerItems:{
  display:'flex',
  flexDirection:'column',
},
textarea:{
width: '140pt',
height:'20pt',
},

}

export default Seller