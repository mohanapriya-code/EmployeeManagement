import React, { useEffect, useState } from 'react'
import "./Tickets.css"
import {useNavigate} from 'react-router'
const Tickets = () => {
    let[ticket, setTicket]=useState([]);
    let navigate=useNavigate()
     const username = 'user';
       const password = '12345';
       const token = btoa(`${username}:${password}`);
   
     useEffect(() => {
       fetch('http://localhost:8080/tickets', {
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
           setTicket(data);
         
         })
         .catch((error) => {
           console.error('Fetch error:', error);
         });
        
     }, []);
     let handleSolved=(id)=>{
        fetch(`http://localhost:8080/tickets/${id}`, {
         method: 'DELETE',
         headers: {
           'Authorization': `Basic ${token}`,
         }
       })
       .then((res)=>res.json()).then((data) => {
         setTicket(prev => prev.filter(emp => emp.ticketID !== id));
    
      })
      .then(() => {
      window.location.reload(); // 👈 refreshes the page
    })
      .catch((error) => {
        console.error('Fetch error:', error);
      });
     }
  return (
    <>
    <h2>Tickets</h2>
    <div className='tickettable'>
            <table style={{width:"100%"}}>
              <tr className='heading'>
                <td>S.No</td>
                <td>EmployeeID</td>
                <td>EmployeeName</td>
                <td>Query</td>
                <td>Action</td>
              </tr>
    {             ticket.map((value)=>(
                <tbody key={value.ticketId}>
                    <tr>
                        <td className='col1' style={{width:"50px"}}>{value.ticketId}</td>
                        <td  style={{width:"100px"}}>{value.employeeID}</td>
                        <td  style={{width:"150px"}}>{value.employeeName}</td>
                        <td  style={{width:"250px"}}>{value.ticketQuery}</td>
                        <td><button onClick={()=>handleSolved(value.ticketId)}>Solved</button></td>
                    </tr>
                    </tbody>
       
        ))    }
         </table>
         <button onClick={()=>navigate(-1)} className='back'>Back</button>
    </div>
    </>
  )
}

export default Tickets