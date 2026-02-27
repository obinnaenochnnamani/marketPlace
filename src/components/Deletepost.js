import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Deletepost(props) {
  var item_to_delete_id= localStorage.getItem("deleteItemId");
  const delete_id=props.deleteItemId;
  const [deleteRep, setDeleteRep]= useState(false)
 
 console.log(item_to_delete_id);
 
 const navigate= useNavigate();
 useEffect(()=>{
 

 axios.post(`http://localhost/saleAppPhp/deletepost.php`,{
  item_to_delete_id,
  
  }).then(response=>{
    console.log(response.data.success)
    setDeleteRep(true)
  
  }).catch(error => console.error(error));
 },[item_to_delete_id])
 


  return (
    <div>
      Deletepost
      {
        deleteRep? navigate('/userProfile'):''
      }
      
      </div>
  )
}

export default Deletepost