import React from 'react'
import { useState } from 'react';
import "./Request.css"
import { useNavigate } from 'react-router';
const Request = () => {
  let navigate=useNavigate()
    let [data,setData]=useState([])
    const token = btoa('user:12345');
     let handleChange=(e)=>{
         const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
       };
    let handleSubmit=(e)=>{
       e.preventDefault();
       const requestData = {
    ...data,
    status: "requested"  
  };
        fetch('http://localhost:8080/requests', {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestData),
        })
          .then(res => {
            if (!res.ok) throw new Error('Update failed');
            return res.text();
          })
          .then(() => {
            alert("Request Sended!");
            navigate(-1); // redirect after update
          })
          .catch(err => console.error(err));
    }
    let statusValue="requested";
  return (
    <div className='requestform'>
      <p>Enter your Request</p>
      <form className='forms' onSubmit={handleSubmit}>
        <input type='text' value={data.requestType} onChange={handleChange} placeholder='Request Type' name='requestType'/>
        <input type='number' value={data.employeeId} onChange={handleChange} placeholder='Enter EmployeeId' name='employeeId'/>
        <input type='text' value={data.employeeName} onChange={handleChange} placeholder='Enter Name' name='employeeName'/>
        <input type='text' value={data.reason} onChange={handleChange} placeholder='Reason for Leave' name='reason'/>
        <input type='text' value={data.date} onChange={handleChange} placeholder='Date (format:DD/MM/YYYY)' name='date'/>
        <button type='submit'>Submit</button>
    </form>
    
    </div>
  )
}

export default Request