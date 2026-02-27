import React, { useState } from 'react'

function Sallercomponent(props) {
    console.log(props.a)
    const [propsValue, setPropsValue]=useState('')
   setPropsValue(props.a)
    
  return (
    <div style={styles.container}>
        Sallercomponent
        {
            propsValue
        }

    </div>
  )
  
}
const styles={
    container:{
        position: 'absolute',       
        top: 0,
        left: 0,
        backgroundColor: 'red',   

    }
}


export default Sallercomponent