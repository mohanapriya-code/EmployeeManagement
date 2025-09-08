import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import "./AddEmployee.css"

const AddEmployee = () => {
      const token = btoa('user:12345');
    let[data,setData]=useState([]);
    let navigate=useNavigate()
   useEffect(()=>{
     fetch('http://localhost:8080/employee/', {
      headers: {
        'Authorization': `Basic ${token}`,
      }
    }).then((res)=>res.json()).then((data)=>{
        setData(data)
    }).catch((err)=>console.log(err))
   },[])
   let handleChange=(e)=>{
     const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
   };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:8080/employee', {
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
  };
  return (
    <>
      <h2>Add New Employee</h2>
    <div className='addcontainer'>
    <form onSubmit={handleSubmit}>
      <div className='form'>
     <div><input name="employeeId" value={data.employeeId} onChange={handleChange} placeholder="ID" required/>
     <input name="employeeName" value={data.employeeName} onChange={handleChange} placeholder="Name" required/>
      <input name="employeeAge" value={data.employeeAge} onChange={handleChange} placeholder="Age" required/>
      <input name="employeeDob" value={data.employeeDob} onChange={handleChange} placeholder="DOB" required/>
      <input name="employeeDepartment" value={data.employeeDepartment} onChange={handleChange} placeholder="Department" required/>
      <input name="employeeSalary" value={data.employeeSalary} onChange={handleChange} placeholder="salary" required/></div>
      <div>
      <input name="employeePosition" value={data.employeePosition} onChange={handleChange} placeholder="position" required />
      <input name="employeeAccountNo" value={data.employeeAcoountNo} onChange={handleChange} placeholder="accountno" required/>
      <input name="employeeAadhaarNo" value={data.employeeAadhaarNo} onChange={handleChange} placeholder="aadhaarno" required/>
      <input name="employeedateOfJoining" value={data.employeeDateOfJoining} onChange={handleChange} placeholder="date of joining" required/>
      <input name="employeeStatus" value={data.employeeStatus} onChange={handleChange} placeholder="status" required/></div>
      </div><button type="submit">Update</button>
    </form></div>
    </>
  )
}

export default AddEmployee