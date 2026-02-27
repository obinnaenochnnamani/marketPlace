import React from 'react'


function Comment(props) {
  return (
    <div style={styles.commentBox}>
      <span>
      <span><img src={props.commentorImage} alt=''style={styles.comentorPix} /> </span>
      <span> name:{props.commentorName}</span>
      </span>

<span> comment:{props.commentorComment}</span>
    </div>
    
  )
}
const styles={
  commentBox:{
    backgroundColor:'#f2f3f4', //#f2f3f4
    padding:'5px',
    color:'#555',
    
    
  },
  comentorPix:{
    borderRadius:'50%',
   height:'40px',
   width:'40px',
  },

}
export default Comment