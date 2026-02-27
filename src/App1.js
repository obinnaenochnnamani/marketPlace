import React from 'react'
import EachUserCard from './components/EachUserCard';
import  myArray from './components/WebObject';
import Comment from './components/Comment';
import { useState } from 'react';
import CommentObj from './components/CommentObject';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import UserInfo from './components/UserInfo';


// import WindowTracker from './components/WindowTracker';

function App1() {
  // const [show, setShow]= React.useState(true)
  // function toggle(){
  //   setShow(prevShow=>!prevShow)
  // }
  const [displayComment, setDisplayComment] = useState(false)
  function showComment(){
      setDisplayComment(prev=>!prev)
      
  }
  const myDisplay= myArray.map(items=> <EachUserCard 
    id={items.id}
    description={items.description}
    UserName={items.uName}
    profileP= {items.imageP}
    location1={items.location}
    threeDots={items.threeDots}
    itemtogive={items.imageItem}
    itemPrice={items.price}
    itemConditon={items.condition}
    itemLocation={items.location2}
    itemComment={items.Comment}
    itemLike={items.like}
    commentC={showComment}

/>)


 
  return (
    <Router>
    <div>
      
    <div style={styles.cardsContainer} >
      {/* <button onClick={toggle}>Toggle WindowTracker</button>
      {show && <WindowTracker/> } */}
  {myDisplay}
      
    
       

    </div>
    <div style={styles.userCommentContainer}>
            {
                displayComment? CommentObj.map((com)=> <Comment
                commentorName={com.uName}
                commentorImage={com.imageP}
                commentorComment={com.Comment}
                
                />)   :''
            }
        </div>
        <Routes>
          <Route path='likepage' element={<Comment />} />
        </Routes>
       
        
    </div>
    </Router>
  )
}

const styles={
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
  userCommentContainer:{
    width:'100%',
    justifyContent:"space-evenly",
    cursor:'pointer',
    display:'flex',
    flexDirection:'column',
    flex:1,
    position:'absolute',
    top:'0%',
    backgroundColor:'#c4c4e699',
    alignItems:'center',
    
},
}
export default App1;