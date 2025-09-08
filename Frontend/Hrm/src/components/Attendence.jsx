import React, { useEffect, useState } from 'react'
import "./Attendence.css"
  import { useNavigate } from 'react-router';
const Attendence = () => {
  let[attendence, setAttendence]=useState([]);
  let navigate=useNavigate()
  useEffect(()=>{
     const username = 'user';
    const password = '12345';
    const token = btoa(`${username}:${password}`);

    fetch('http://localhost:8080/attendence', {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json',
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setAttendence(data);
     
      })
      .catch((error) => {
        console.error('Fetch error:', error);
      });
     
  }, []);
  
  return (
    <>
  
    <h2>Daily Attendence</h2>
      <div className='attendencebox'>
     <table >
      <div className='heading'>
        <tr className='row'>
          <td className='column'>EmployeeID</td>
          <td className='column'>EmployeeName</td>
          <td className='column'>Department</td>
          <td className='column'>Date</td>
          <td className='column'>Status</td>
          </tr></div>
    {
        attendence.map((data)=>(
            <div key={data.id}>
           
                <tbody>
                    <tr className='row'>
                        <td className='column'>{data.employeeId}</td>
                        <td className='column'>{data.employeeName}</td>
                        <td className='column'>{data.department}</td>
                        <td className='column'>{new Date(data.employeeDate).toLocaleDateString()}</td>
                        <td className='column'>{data.employeeStatus}</td>
                    </tr>
                </tbody>
            </div>
        ))
         
    }   </table>
    <button className='back' onClick={()=>navigate(-1)}>Back</button>
    </div>
    </>
  )
}

export default Attendence