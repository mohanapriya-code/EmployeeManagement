import React from 'react'
  import { useEffect, useState } from 'react';
  import { Link, useNavigate } from 'react-router';
  import './ViewEmployee.css'
const ViewEmployee = () => {
  let navigate=useNavigate();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    // This will run once when the component loads
    const username = 'user';
    const password = '12345';
    const token = btoa(`${username}:${password}`);

    fetch('http://localhost:8080/employee', {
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
        setEmployees(data);
     
      })
      .catch((error) => {
        console.error('Fetch error:', error);
      });
     
  }, []); // ← empty dependency array means this runs only once
   let handleDelete=(id)=>{
    if(window.confirm("Are you sure want to delete?")){
     const username = 'user';
    const password = '12345';
    const token = btoa(`${username}:${password}`);
     fetch(`http://localhost:8080/employee/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Basic ${token}`,
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.text();
      })
      .then((data) => {
         setEmployees(prev => prev.filter(emp => emp.employeeId !== id));
    
      })
      .catch((error) => {
        console.error('Fetch error:', error);
      });}
      else{
        navigate('/viewemployee')
      }
   }
 
  return (
    <div>
      <h2>HR Employees Directory</h2>
              <table>
                <div>
                <tr className='headrow'>
                  <td style={{width:"50px"}}>ID</td>
                  <td>Name</td>
                  <td style={{width:"50px"}}>Age</td>
                  <td>Date of birth</td>
                  <td>Position</td>
                  <td style={{width:"150px"}}>AccountNo</td>
                  <td style={{width:"150px"}}>AadhaarNo</td>
                  <td>Date of Joining</td>
                  <td>Department</td>
                  <td>Salary</td>
                  <td>Status</td>
                  <td style={{width:"200px"}}>Action</td>
                </tr></div>
             {employees.map((emp, index) => (
        <div key={index}>
           
                <tbody>
           <tr className='subtr'>
                    <td style={{width:"50px"}}>{emp.employeeId}</td>
                    <td>{emp.employeeName}</td>
                    <td style={{width:"50px"}}>{emp.employeeAge}</td>
                    <td>{emp.employeeDob}</td>
                    <td>{emp.employeePosition}</td>
                    <td style={{width:"150px"}}>{emp.employeeAccountNo}</td>
                    <td style={{width:"150px"}}>{emp.employeeAadhaarNo}</td>
                    <td>{emp.employeeDateOfJoining}</td>
                    <td>{emp.employeeDepartment}</td>
                    <td>{emp.employeeSalary}</td>
                    <td>{emp.employeeStatus}</td>
                    <td><button className='update'><Link className='text' to={`/updateemployee/${emp.employeeId}`}  >Update</Link></button></td>
                    <td><button className='delete' onClick={()=>handleDelete(emp.employeeId)}>Delete</button></td>
           </tr>
</tbody>    </div> 
        
            
      ))}</table> 
      <button className='back' onClick={()=>navigate(-1)}>Back</button>
    </div>
  );
}




export default ViewEmployee