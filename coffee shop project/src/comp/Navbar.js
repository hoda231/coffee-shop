import React, { useState } from "react";
import { Link, useMatch, useResolvedPath } from "react-router-dom"
import Imgg from "../components/data/assets/PIC.png";

import "./Navbar.css"


function Navba() {
    const [Menu,SetMenu]=useState("menu");
  const [openLinks, setOpenLinks] = useState(false);

  const toggleNavbar = () => {
    setOpenLinks(!openLinks);
    const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links li");


  };
  return (
   
    <div>
        
        <nav>
        
          
      
        <div class="logo">
         <h1>Coffee Shop</h1>
        </div>
       
        <ul class="nav-links">
           <label> <CustomLink  to="/" onClick={()=>SetMenu("Home")} className={Menu==="home"?"actiive":""} >Home</CustomLink> </label>
            <label><CustomLink to="/about" onClick={()=>SetMenu("about")} className={Menu==="home"?"actiive":""}>About Us</CustomLink></label>
            <label><CustomLink  to="/clints" onClick={()=>SetMenu("clint")} className={Menu==="home"?"actiive":""}  >Clints</CustomLink></label>
        
            <label><CustomLink to="/contact"  onClick={()=>SetMenu("contact")} className={Menu==="home"?"actiive":""}>Contact Us</CustomLink></label>
            <li><button class="login-button" href="#">Login</button></li>
            <li><button class="join-button" href="#">Join</button></li>
        </ul>
        
    </nav>
    <img className="IMGG" src={Imgg} />
</div>
     
  );
}
function CustomLink({ to, children, ...props }) {
  const resolvedPath = useResolvedPath(to)
  const isActive = useMatch({ path: resolvedPath.pathname, end: true })

  return (
    <li className={isActive ? "active" : ""}>
      <Link to={to} {...props}>
        {children}
      </Link>
    </li>
  )
}

export default Navba;
