import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "./UpdateEmployee.css"
const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    employeeName: '',
    employeeAge: '',
    employeeDob: '',
    employeePosition: '',
    employeeAccountNo: '',
    employeeAadhaarNo: '',
    employeeDateOfJoining: '',
    employeeDepartment: '',
    employeeSalary: '',
    employeeStatus: '',
  });

  const token = btoa('user:12345'); // replace with actual values

  // Fetch employee data on page load
  useEffect(() => {
    fetch(`http://localhost:8080/employee/${id}`, {
      headers: {
        'Authorization': `Basic ${token}`,
      }
    })
      .then(res => res.json())
      .then(data => setEmployee(data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8080/employee/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(employee),
    })
      .then(res => {
        if (!res.ok) throw new Error('Update failed');
        return res.text();
      })
      .then(() => {
        alert("Employee updated!");
        navigate('/viewemployee'); // redirect after update
      })
      .catch(err => console.error(err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Update Employee</h2><div className='innerContainer'>
      <div className='values'><label>Employee Name</label><input name="employeeName" value={employee.employeeName} onChange={handleChange} placeholder="Name" /></div>
      <div className='values'> <label>Employee Age</label><input name="employeeAge" value={employee.employeeAge} onChange={handleChange} placeholder="Age" /></div>
     <div className='values'><label>Employee DOB</label>  <input name="employeeDob" value={employee.employeeDob} onChange={handleChange} placeholder="DOB" /></div>
      <div className='values'><label>Department</label> <input name="employeeDepartment" value={employee.employeeDepartment} onChange={handleChange} placeholder="Department" /></div>
      <div className='values'><label>Position</label> <input name="employeePosition" value={employee.employeePosition} onChange={handleChange} placeholder="Position" /></div>
      <div className='values'><label>Employee Salary</label><input name="employeeSalary" value={employee.employeeSalary} onChange={handleChange} placeholder="Salary" /></div>
      <div className='values'><label>Employee AccountNo</label> <input name="employeeAccountNo" value={employee.employeeAccountNo} onChange={handleChange} placeholder="AccountNo" /></div>
      <div className='values'><label>Employee AadhaarNo</label> <input name="employeeAadhaarNo" value={employee.employeeAadhaarNo} onChange={handleChange} placeholder="AadhaarNo" /></div>
       <div className='values'><label>Employee Status</label><input name="employeeStatus" value={employee.employeeStatus} onChange={handleChange} placeholder="Status" /></div>
     <div className='values'><label>Date of Joining</label>  <input name="employeeDateOfJoining" value={employee.employeeDateOfJoining} onChange={handleChange} placeholder="DOJ" /></div>
      <button className='butn' type="submit">Update</button></div>
    </form>
  );
};

export default UpdateEmployee;
