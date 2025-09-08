import React, { useEffect, useState } from 'react'
import Nav from './Nav'
import { useNavigate } from 'react-router';
import "./EmployeeLogin.css"
import { format } from 'date-fns';


const EmployeeLogin = () => {
  let [employeeid,setEmployeeId]=useState(0)
  let [employeedetails,setEmployeeDetails]=useState(null)
  const [error, setError] = useState('');
  let navigate=useNavigate();
  const now = new Date();
const formatted = format(now, 'yyyy-MM-dd');
  const username = 'user';
      const password = '12345';
      const token = btoa(`${username}:${password}`);
    const handleLogin = async () => {
    try {
      

      const response = await fetch(`http://localhost:8080/employee/login?employeeId=${employeeid}`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${token}`,
        }
      });

      if (!response.ok) {
        throw new Error('Employee not found');
      }

      const data = await response.json();
      setEmployeeDetails(data);
      navigate('/employee-dashboard', { state: { employee: data } });
      setError('');
    } catch (err) {
      console.error(err.message);
      setEmployeeDetails(null);
      setError(err.message);
    }
  };
 

  
  return (
    <>
    <div className='login'>
      <h1>LOGIN</h1>
      <input type='text' placeholder='Enter your Name' required></input>
      <input type='number' placeholder='Enter Employee Id'  
        onChange={(e) => setEmployeeId(e.target.value) }/>
      <button onClick={handleLogin}>Submit</button>
    </div>

    </>
  )
}

export default EmployeeLogin