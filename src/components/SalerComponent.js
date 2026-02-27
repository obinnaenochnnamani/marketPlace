import React from 'react'

function SalerComponent(props) {
    const itemID= props.c
    const saleid= props.d
    console.log(props.c)
    console.log(props.myname)

    console.log("saller component")
  return (

    <div>

        <h1 style={styles.container}>
            
            
            
             obinna

            
       {
            itemID
        }
      
       
       {
        saleid
        }
       </h1>
            
           
        
      
       
    </div>
  )
}
const styles={
    container:{
        zIndex: -1,
        position:'absolute', 
        top:0,
        left:0,
        backgroundColor:'blue', 
        padding:'12px'
    },

}

export default SalerComponent