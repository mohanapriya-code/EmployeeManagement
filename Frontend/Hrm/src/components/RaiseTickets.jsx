import React, { useState } from 'react'
import { data } from 'react-router'

const RaiseTickets = () => {
let [data,setData]=useState([])
const token = btoa('user:12345');
 let handleChange=(e)=>{
     const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
   };
let handleSubmit=(e)=>{
   e.preventDefault();
    fetch('http://localhost:8080/tickets', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
      .then(res => {
        if (!res.ok) throw new Error('Update failed');
        return res.text();
      })
      .then(() => {
        alert("Employee added!");
        navigate('/viewemployee'); // redirect after update
      })
      .catch(err => console.error(err));
}
  return (
    <div className='requestform'>
      <p>Raise Your Ticket</p>
    <form className='forms' onClick={handleSubmit}>
        <input type='number' value={data.ticketId} onChange={handleChange} placeholder='Set Ticket Number' name='ticketId'/>
        <input type='number' value={data.employeeID} onChange={handleChange} placeholder='Enter EmployeeId' name='employeeID'/>
        <input type='text' value={data.employeeName} onChange={handleChange} placeholder='Enter Name' name='employeeName'/>
        <input type='text' value={data.ticketQuery} onChange={handleChange} placeholder='Enter your Query' name='ticketQuery'/>
        <button type='submit'>Submit</button>
    </form>
    </div>
  )
}

export default RaiseTickets 