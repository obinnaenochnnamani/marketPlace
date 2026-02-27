import React from 'react'
import { Link } from 'react-router-dom';

function MenuBtn() {

    function openNav() {
        document.getElementById( "mySidepanel" ).style.width = "250px" ;
        }
        /* Set the width of the sidebar to 0 (hide
        it) */
        function closeNav() {
        document.getElementById( "mySidepanel" ).style.width = "0" ;
        }
  return (
    <div>
              <span>
        
<div id ="mySidepanel" className ="sidepanel">
<div
class ="closebtn" onClick ={closeNav}> &times; </div>
<Link to="/"> Home</Link>
<Link to="/Register" >SignUp</Link>
<Link to="/signin"> SignIn </Link>
<Link to='/'> Feedback </Link>
<Link to='/'> Contact Us </Link>



</div>
<button className="openbtn" onClick ={openNav}> &#9776;  </button>
</span>
  </div>

   
  )
}

export default MenuBtn