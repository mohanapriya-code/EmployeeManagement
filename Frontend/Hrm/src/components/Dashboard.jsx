import React from 'react';
import Nav from './Nav';
import { useLocation, useNavigate } from 'react-router-dom';
import { MdOutlineSettings } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { FaList } from "react-icons/fa";
import { FcApproval } from "react-icons/fc";
import { GiCancel } from "react-icons/gi";
import { IoIosLogOut } from "react-icons/io";
import "./HrmLogin.css"

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hrDetails = location.state?.hrDetails;

  const [employeeCount, setEmployeeCount] = React.useState(0);
  const [request, setRequest] = React.useState([]);

  const username = 'user';
  const password = '12345';
  const token = btoa(`${username}:${password}`);

  // Fetch employee count
  React.useEffect(() => {
    fetch('http://localhost:8080/employee/count', {
      headers: {
        'Authorization': `Basic ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setEmployeeCount(data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch all requests
  React.useEffect(() => {
    fetch("http://localhost:8080/requests", {
      headers: {
        'Authorization': `Basic ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setRequest(data))
      .catch(err => console.error(err));
  }, []);

  // Approve request
  const approveRequest = (requestItem) => {
    const updatedRequest = {
      ...requestItem,
      status: "approved"
    };

    fetch("http://localhost:8080/requests", {
      method: "PUT",
      headers: {
        'Authorization': `Basic ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedRequest)
    })
      .then(response => {
        if (!response.ok) throw new Error("Failed to update request");
        setRequest(prev =>
          prev.map(r =>
            r.requestId === updatedRequest.requestId ? updatedRequest : r
          )
        );
        alert("Approved!");
      })
      .catch(error => console.error("Error updating request:", error));
  };

  // Delete request
  const handleDelete = (id) => {
    fetch(`http://localhost:8080/requests/${id}`, {
      method: "DELETE",
      headers: {
        'Authorization': `Basic ${token}`,
        "Content-Type": "application/json"
      },
    })
      .then(() => setRequest(prev => prev.filter(emp => emp.employeeId !== id)))
      .catch((err) => console.log("error!", err));
  };

  if (!hrDetails) return <p>Access denied. Please log in.</p>;

  return (
    <div className='section'>
      <Nav employee={hrDetails.hrName} />
      <div className='hrmContainer'>
        <label className='label' htmlFor='list'><FaList /></label>
        <input type='checkbox' id='list' className='checks' />
        <div className='left'>
          <div className='sub'>
            <p onClick={() => navigate('/viewemployee')}>View Employee</p>
            <p onClick={() => navigate('/addemployee')}>Add New Employee</p>
            <p onClick={() => navigate('/managedepartment')}>Manage Department</p>
          </div>
          <div className='sub'>
            <p onClick={() => navigate('/employeeAttendence')}>Attendance</p>
          </div>
          <div className='sub'>
            <p onClick={() => navigate('/tickets')}>Tickets</p>
          
          </div>
        </div>
        <div className='right'>
          <IoIosLogOut className='setting'onClick={()=>{
            navigate('/HrmLogin') 
            alert("loggedOut");
          }}  />
          <h3 className='total' onClick={() => navigate('/viewemployee')}>
            <IoPerson /> Total Employee {employeeCount.toLocaleString()}
          </h3>
          <div className='pending'>
            <h3>Pending Requests</h3>
            <table>
              <thead>
                <tr>
                  <th>RequestID</th>
                  <th>RequestType</th>
                  <th>EmployeeID</th>
                  <th>EmployeeName</th>
                  <th>Reason</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {request.filter(details => details.status === 'requested')
                  .map((details) => (
                    <tr key={details.requestId}>
                      <td>{details.requestId}</td>
                      <td>{details.requestType}</td>
                      <td>{details.employeeId}</td>
                      <td>{details.employeeName}</td>
                      <td>{details.reason}</td>
                      <td>{details.date}</td>
                      <td>
                        <FcApproval onClick={() => approveRequest(details)} />
                        <GiCancel onClick={() => handleDelete(details.employeeId)} />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
