import React, {useEffect,useState} from 'react';
import axios from 'axios';
import {Link } from "react-router-dom";

const SaHome = () => {

  useEffect( () => {
    window.scrollTo(0, 0);
    alluser();	
  }, []); 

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

  const deleteConfirm = (id) => {
    if (window.confirm("Are you sure?")) {
      deleteUser(id);
    }
  };
  const deleteUser = async (id) => {
    try {
      axios.post(`http://localhost/phpReact/deleteusers.php`, { 
        userids: id,
        
      })
      .then(res => {
        setuser([]);
        alluser();
        return;
       })
    } catch (error) { throw error;}    
  }

  return (
<div>
<Link to="/insert" className='btn'> Create User </Link>
    {isuser.map((item,index)=>(
<div className="list" key={item.user_id}>
<p>id: {item.cardid}</p>
<p>Name: {item.description}</p>
<p>Email: {item.picture}</p>
<p>Date: {item.price}</p>
<Link  to={`edit/${item.user_id}`} className="btn default-btn"> Edit </Link>
<p onClick={() => deleteConfirm(item.user_id)} className="btn default-btn"> Delete </p> 
</div>
  ))}
</div>
  )
}

export default SaHome
