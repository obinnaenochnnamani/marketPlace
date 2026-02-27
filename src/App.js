
import React, { useEffect, useState } from 'react'

import {BrowserRouter as Router,  Route, Routes} from 'react-router-dom'
// import Dashboard from './components/Dashboard';
// import Header from './components/Header';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
// import UserHome from './components/UserHome';
// import Userpage from './components/Userpage';
import Logout from './components/Logout';
// import Header from './components/Header';
import Register from './components/Register';
import AddContent from './components/AddContent';
import UploadItemPicture from './components/UploadItemPicture';
import ImageLoad from './components/ImageLoad';
import UserProfile from './components/UserProfile';
import Message from './components/Message';
import Seller from './components/Seller';
import Deletepost from './components/Deletepost';




function App() {
  const [getUsermail, setGetusermail]=useState('')
  const [itemToDeleteId, setItemToDeleteid]= useState("")
 useEffect(()=>{
   var userEmail= localStorage.getItem('email');
   setGetusermail(userEmail)

 },[]);
 console.log(getUsermail);
 
 useEffect(()=>{
  var item_to_delete_id= localStorage.getItem("deleteItemId");
  setItemToDeleteid(item_to_delete_id)

 },[])
   console.log(itemToDeleteId)

 return (
  <Router>
   {/* <Header /> */}
  <div>
  
  
    <Routes>
     
      <Route path='/' element={<Home />} />
      {/* <Route path='/dashboard' element={<Dashboard/>} /> */}
      <Route path='/logout' element={<Logout />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />

      {/* <Route path='/userpage' element={<Userpage />} /> */}
      <Route path='/signup' element={<Signup/>} />
      {/* <Route path='/userhome/:ids' element={<UserHome/>} /> */}
      <Route path='/addContent' element={<AddContent />} />
      <Route path='/addItemPictureComponent' element={<UploadItemPicture />} />
      <Route path='/ImageLoad' element={<ImageLoad />} />
      
      <Route path="/userProfile" element={<UserProfile  uMail={getUsermail}/>} />
      <Route path='/message' element={<Message />} />
      <Route path='/seller/:itemid?/:salerid' element={<Seller />} />
      <Route path='/deletePost' element={<Deletepost deleteItemId={itemToDeleteId} />} />
    </Routes>
  

    </div>
    {/* {
      getUsermail
    } */}
    
     
    </Router>  

  )
}

export default App;