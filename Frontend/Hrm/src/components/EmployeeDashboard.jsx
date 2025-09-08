import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Nav from './Nav';
import './EmployeeLogin.css';

import { format } from 'date-fns';

const EmployeeDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee;

  const now = new Date();
  const formatted = format(now, 'yyyy-MM-dd');

  const username = 'user';
  const password = '12345';
  const token = btoa(`${username}:${password}`);

  if (!employee) {
    return <p>Access Denied. Please log in first.</p>;
  }

  const handlePunch = () => {
    fetch(`http://localhost:8080/attendence?employeeId=${employee.employeeId}&employeeName=${employee.employeeName}&department=${employee.employeeDepartment}&employeeDate=${formatted}&employeeStatus=present`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${token}`,
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('Update failed');
        return res.text();
      })
      .then(() => {
        alert("Punched! Have a Nice Day!!!");
      })
      .catch(err => console.error(err));
  };

  return (
    <div className='section'>
      <Nav employee={employee} />
      <div className='EmployeeContainer'>
        
        <div className='buttons'>
          <button className='requestbtn' onClick={() => navigate('/requests')}>Requests</button>
          <button className='requestbtn' onClick={handlePunch}>Punch</button>
          <button className='requestbtn' onClick={() => navigate('/raisetickets')}>Raise Tickets</button>
           <button className='requestbtn' onClick={()=>{navigate('/employees'); alert("loggedOut!")}}>Log Out</button>
        </div>
        <div className='innerBox'>
          <h3>Profile Details</h3>
          <div className='grid'>
            <table>
              <tbody>
                <div className='tabled'>
                  <div>
                    <tr><td>ID</td><td>{employee.employeeId}</td></tr>
                    <tr><td>Name</td><td>{employee.employeeName}</td></tr>
                    <tr><td>Date of Birth</td><td>{employee.employeeDob}</td></tr>
                    <tr><td>Age</td><td>{employee.employeeAge}</td></tr>
                    <tr><td>Account No</td><td>{employee.employeeAccountNo}</td></tr>
                    <tr><td>Aadhar No</td><td>{employee.employeeAadhaarNo}</td></tr>
                  </div>
                  <div>
                    <tr><td>Department</td><td>{employee.employeeDepartment}</td></tr>
                    <tr><td>Position</td><td>{employee.employeePosition}</td></tr>
                    <tr><td>Date of Joining</td><td>{employee.employeeDateOfJoining}</td></tr>
                    <tr><td>Salary</td><td>{employee.employeeSalary}</td></tr>
                    <tr><td>Status</td><td>{employee.employeeStatus}</td></tr>
                  </div>
                </div>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
