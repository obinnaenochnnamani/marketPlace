import React from 'react'
import BigscreenMenu from './BigscreenMenu';
import SmallscreenMenu from './SmallscreenMenu';

function WindowTracker() {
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
        <div>{windowWidth > 454 ? <BigscreenMenu />: <SmallscreenMenu />
        }
        
        
        </div>

    </div>
  )
}


export default WindowTracker;