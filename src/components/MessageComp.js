import React, {useState} from 'react'

import { useEffect } from 'react';
import axios from 'axios';

function MessageComp(props) {
  // const[keepBuyersId, setKeepBuyersId]= useState("")
  // const [keepSalersId, setKeepSalersId]= useState("")
  const[ keepItemsId, setKeepItemsId] = useState()

  // const buyers_id= props.buyersids
  // const salers_id= props.saleids
  const items_id= props.pr
  console.log(props.saleids)
  console.log(props.buyersids)
  console.log(props.pr)
  // const j= props.saleids
  // console.log(j)
  // const mySalersID=props.saleids
  // const myBuyersId=props.buyersids
  // const myItemID=props.pr
  
  useEffect(()=>{
    // setKeepBuyersId(buyers_id)
    // setKeepSalersId(salers_id)
    setKeepItemsId(items_id)
    handlePreviousMsg();
    },[])
   
   
    const handlePreviousMsg=async(e)=>{
      try{
        axios.post(`http://localhost/saleAppPhp/getting_msg.php`, {
          // salesPersonID:keepSalersId,
          // buyersPersonID:keepBuyersId,
           itemDemandID:items_id

        })
        .then(res=>{
          
          // console.log(res.data.name)
          console.log(res.data.success)
        })
    
      } catch(error) {throw error;}
     
    }
  return (
    <div>
      
         I will fetch the previous messages
    </div>
  )
}

export default MessageComp