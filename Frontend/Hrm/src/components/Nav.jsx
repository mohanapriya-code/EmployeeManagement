import React from 'react'
import { PiClipboardTextBold } from "react-icons/pi";
import { IoNotifications } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { useNavigate } from 'react-router';
import "./Nav.css"
const Nav = ({employee}) => {
  
  return (
    <>
    { employee && (
    <div className='NavContainer'>
        <div><h1><PiClipboardTextBold onClick={()=>Navigate('/')}/>Dashboard</h1></div>
     <div className='NavIcon'>  < IoNotifications/>
       <h3><FaUser/> Hi!{employee.employeeName}</h3>
    </div>
    </div>
    )}
    </>
  )
}

export default Nav