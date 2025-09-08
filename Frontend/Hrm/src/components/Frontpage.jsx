import React from 'react'
import { IoPerson } from "react-icons/io5";
import { BsPersonFillGear } from "react-icons/bs";
import "./FrontPage.css"
import { useNavigate } from 'react-router';

const Frontpage = () => {
 let navigate=useNavigate()
    return (
   <>
   <div className='container'>
    <div className='innerbox'>
        <button onClick={()=>navigate("/employees")}><IoPerson />Employees </button>
        <button onClick={()=>navigate("HrmLogin")}> <BsPersonFillGear/>HRM</button>
    </div>
   </div>
   </>
  )
}

export default Frontpage