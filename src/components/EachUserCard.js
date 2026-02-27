import React from 'react'
import {Link} from 'react-router-dom'



function EachUserCard(props) {
    
 
  return (
   
    <div style={styles.EachUserCardContainer} key={props.id}>
        <span style={styles.pixNameThreeDot}>
        <span style={styles.pixName}>
            <span style={styles.Userpix}>
                <img src={props.profileP} alt='profile_pix'
                 style={styles.UserProfilePix}
                /></span>
            <span style={styles.UserNameLocation}> {props.UserName} <br/>
            <i style={styles.UserLocation}> {props.location1}</i></span>
         </span>
         <span style={styles.threeDot}> {props.threeDots}</span>

        </span>
        <span style={styles.discription}>
            <p>
                {props.description}

            
            </p>
        </span>
        <span style={styles.userItem}>
            <p>
              
                    <img src={props.itemtogive} alt='profile_pix'
                    style={styles.UserItemPix}
                    
                   />
               
            </p>
        </span>
        <span  style={styles.priceLocation}>
            
            <span style={styles.priceStyle}>{props.itemPrice}</span>
            <span style={styles.buy}>Buy</span>
            
            
        </span>
        <span  style={styles.priceLocation}>
        <Link to='likepage'>
            <span style={styles.like}>Like</span>
            </Link>
          
            <span style={styles.comment} onClick={props.commentC}>Comment</span>
        </span>
        
        
        


    </div>
    
  )
}
const styles={
//     userCommentContainer:{
// backgroundColor:'green',
// position:'inherite',
// height:'150px',
// width:'200px',
// overflow:'auto',
// overflowX:'hidden'

//     },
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
        width:'97%',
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
        width:'97%',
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
      height:"600px",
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
export default EachUserCard