import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Frontpage from './components/Frontpage'
import EmployeeLogin from './components/EmployeeLogin'
import HrmLogin from './components/HrmLogin'
import ViewEmployee from './components/ViewEmployee'
import UpdateEmployee from './components/UpdateEmployee'
import ManageDepartment from './components/ManageDepartment'
import AddEmployee from './components/AddEmployee'
import Attendence from './components/Attendence'
import Tickets from './components/Tickets'
import RaiseTickets from './components/RaiseTickets'
import Request from './components/Request'
import Dashboard from './components/Dashboard'
import EmployeeDashboard from './components/EmployeeDashboard'
const Rout = () => {
  return (
    <>
    <Routes>
        <Route path='/' element={<Frontpage/>}/>
        <Route path='/employees' element={<EmployeeLogin/>}/>
        <Route path='/HrmLogin' element={<HrmLogin/>}/>
        <Route path='/viewemployee' element={<ViewEmployee/>}/>
        <Route path='/updateemployee/:id' element={<UpdateEmployee/>}/>
        <Route path='/addemployee/' element={<AddEmployee/>}/>
        <Route path='/managedepartment' element={<ManageDepartment/>}/>
        <Route path='/employeeAttendence' element={<Attendence/>}/>
        <Route path='/tickets' element={<Tickets/>}/>
       <Route path='/raisetickets' element={<RaiseTickets/>}/>     
        <Route path='/requests' element={<Request/>}/>
        <Route path='/employee-dashboard' element={<EmployeeDashboard/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
    </Routes>
    
    </>
  )
}

export default Rout