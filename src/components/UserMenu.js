import React from 'react'

function UserMenu() {
    const [windowWidth, setWindowWidth]= React.useState(window.innerWidth);
    React.useEffect(()=>{
      function watchWidth(){
        setWindowWidth(window.innerWidth)
      }
      window.addEventListener("resize", watchWidth)
      return function(){
        window.removeEventListener("resize", watchWidth)
      }
    }, [])
  return (
    <div>

        <h1> window width: {windowWidth}</h1>
        <div>{windowWidth > 454 ?"bigger" : 
        <span style={styles.userMenuContainer}>
           <span>
                Home
            </span>
            <span>
                Me
            </span>
            <span>
                Add
            </span>
            <span>
                Search
            </span>
            <span>
                Messages
            </span>
        </span>}</div>
{
    windowWidth
}
    </div>
  )
}
const styles={
    userMenuContainer:{
        display:"flex",
        flexDirection:'column',
        width:"15%",
        backgroundColor:"blue",
        // alignItems:"flex-end",
        justifyContent:"flex-end",
        zIndex:1,

    }
}

export default UserMenu