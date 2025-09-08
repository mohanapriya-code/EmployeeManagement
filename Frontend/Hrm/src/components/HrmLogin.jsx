import React from 'react'
import Nav from './Nav'
import "./HrmLogin.css"
import { useNavigate, useParams} from 'react-router-dom'
import { useState, useEffect } from 'react';


const HrmLogin = () => {
let navigate=useNavigate();
 const [employeeCount, setEmployeeCount] = useState(0);
 let[request,setRequest]=useState([])
  const username = 'user';        // 🔐 your backend username
        const password = '12345';       // 🔐 your backend password
        const token = btoa(`${username}:${password}`);
  useEffect(() => {
    const fetchCount = async () => {
      try {
       
        const response = await fetch('http://localhost:8080/employee/count',{
            headers: {
            'Authorization': `Basic ${token}`,
          }
        }); // adjust URL if needed
        if (!response.ok) {
          throw new Error('Failed to fetch count');
        }
        const data = await response.json();
        setEmployeeCount(data);
      } catch (error) {
        console.error('Error fetching employee count:', error);
      }
    };

    fetchCount();
  }, []);
  let[hrid,setHrId]=useState(0);
  let[hrdetails,setHrDetails]=useState(null)
  let[hrname,setHrName]=useState(null);
  let handleChange=(value)=>{
    setHrName(value);
  }
   let handleChangeId=(value)=>{
    setHrId(value);
  }

useEffect(()=>{
  fetch("http://localhost:8080/requests",{
    method:'GET',
    headers:{
      'Authorization':`Basic ${token}`
    }
  })
  .then((res)=>res.json())
  .then((data)=>{
   setRequest(data);
  //  alert("request getted");
  }).catch((err)=>console.log("error!"))
},[])  


let handlePunch=()=>{

  fetch('http://localhost:8080/hr', {
  method: 'GET',
  headers: {
    'Authorization': `Basic ${token}`,
    'Content-Type': 'application/json'  // Optional for GET
  }
})
  .then(res => {
    if (!res.ok) throw new Error('Failed to fetch HR data');
    return res.json(); // expecting array of HR objects
  })
  .then((data) => {
    const match = data.find(
      (item) => item.hrId == hrid && item.hrName === hrname
    );

    if (match) {
      setHrDetails(match);
       navigate('/dashboard', { state: { hrDetails: match } }); 
    } else {
      console.warn('No matching HR found.');
      alert("Not Found!");
      setHrDetails(null); // Optional: clear previous data
    }
  })
  .catch(err => {
    console.error('Error:', err);
  });
  
}
  


  return (
    <>
    <div className='login'>
      <input type='number' placeholder='Enter HR ID'  onChange={(e)=>{handleChangeId(e.target.value)}}/>
      <input type='text' placeholder='HR Name' onChange={(e)=>{handleChange(e.target.value)}} />
      <button onClick={handlePunch}>Login</button>
    </div>
 
    </>
  )

}
export default HrmLogin;