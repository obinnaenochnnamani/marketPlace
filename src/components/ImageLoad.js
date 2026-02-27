import React, { useState, } from 'react'
import axios from 'axios';
import AddContent from './AddContent';


function ImageLoad() {

  const[selectedFile, setSelectedFile]= useState(null);
  const[isFilePicked, seIsFilePicked]=useState(false);
  const[imageName, setImageName] = useState("")
 



   
  const onChangeHandler=(event)=>{
    setSelectedFile(event.target.files[0]);
    
    

  }
  const onClickHandler=()=>{
    if(!selectedFile){
      seIsFilePicked(false)
      return;

    }
    const newdata=new FormData();
    newdata.append('file', selectedFile);
   
  

    axios.post(`http://localhost/saleAppPhp/ImageLoad.php`, newdata)
    .then((res)=>{
      // console.log(res.statusText)
      console.log(res.data.success)
      if(res.data.success){
        console.log(res.data.Msg)
        seIsFilePicked(true)
        console.log(res.data.ImageName)
        var ImageName= res.data.ImageName
        setImageName(ImageName)
        
      }
      if(res.data.unsuccess){
        console.log(res.data.Msg1)
        seIsFilePicked("File Format Not Supported")
      }
     
      
    } ) 

    
    
    
    
  }

  return (
    <div style={styles.MainContainer  }> 
    <div style={styles.selectedFileContainer}>
      
      <h2>Select Picture</h2>
      <p>{isFilePicked? <p style={styles.success}>Uploaded Successfuly</p>:
      <p style={styles.response}>Select Picture(Format jpeg, png, gif, jpg)</p>}</p>
     
    <p>
      {
        isFilePicked?<span style={styles.userItem}> 
         
          <img src={`../imgF/${imageName}`} alt='item_pix'
                    style={styles.UserItemPix}
                    
                   />
          
        
        
        </span>:<span>
          <input 
              style={styles.inputField}
              type='file'
              name="file"
              onChange={onChangeHandler}
              required
      
      />
        <button style={styles.submitButton} onClick={onClickHandler}>Upload</button>
      
      </span>
      }
    </p>
      
      
     
      {
        isFilePicked?<AddContent itemImageName={imageName}/>:""
      }
      </div>
     </div>


    
  )
 
}
const styles={
  inputField:{
    padding:'10px',
    cursor:'pointer',
    marginBottom:'25px',
    backgroundColor:'#f3f3f3',
    borderRadius:'10px',
    border:'0.5px solid #ddd',
  },
  MainContainer:{
    width:'100%',
    height:'100%',
    justifyContent:"center",
    cursor:'pointer',
    display:'flex',
    allignItems:'center',
    marginTop:'20px',
    flex:1,
  
    backgroundColor:' #f2f2f2', // #b2b3e7  #e51a4c 

    
  },
  selectedFileContainer:{
    margin:'20px',
    borderRadius:'10px',
    border:'0.5px solid #ddd',
    backgroundColor:'#f3f3f3',
    padding:'20px',
    display:'flex',
    
   
    flexDirection:"column",
    width:'350px',
    
   
  },
  submitButton:{
    padding:'15px',
    fontSize:'12pt',
    color:'#000',
    cursor:'pointer',
  },
  response:{
    color:'red',
  },
  success:{
    color:'green',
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
}
export default ImageLoad