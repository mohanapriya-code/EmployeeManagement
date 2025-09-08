package com.example.Hrm.service;

import com.example.Hrm.model.Employee;
import com.example.Hrm.respository.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {
    @Autowired
     EmployeeRepo employeeRepo;
    public List<Employee> getEmployeeDetails() {
    return   employeeRepo.findAll();

    }
    public String addEmployeeDetails(Employee employee) {
         employeeRepo.save(employee);
         return "added";
    }


    public void updateEmployeeDetails(int id,Employee newEmployee) {
        Employee exits=employeeRepo.findById((long) id).orElseThrow(()-> new RuntimeException("Error"));

        exits.setEmployeeAge(newEmployee.getEmployeeAge());
        exits.setEmployeeDob(newEmployee.getEmployeeDob());
        exits.setEmployeeName(newEmployee.getEmployeeName());
        exits.setEmployeeDepartment(newEmployee.getEmployeeDepartment());
        exits.setEmployeeAadhaarNo(newEmployee.getEmployeeAadhaarNo());
        exits.setEmployeeAccountNo(newEmployee.getEmployeeAccountNo());
        exits.setEmployeeSalary(newEmployee.getEmployeeSalary());
        exits.setEmployeeDateOfJoining(newEmployee.getEmployeeDateOfJoining());
        exits.setEmployeePosition(newEmployee.getEmployeePosition());
        exits.setEmployeeStatus(newEmployee.getEmployeeStatus());
        employeeRepo.save(exits);
    }

    public void deleteEmployeeDetails(int id) {
        Employee exit=employeeRepo.findById((long) id).orElseThrow(()->new RuntimeException("Error!"));
        employeeRepo.delete(exit);
    }

    public Optional<Employee> getEmployee(int id) {
       Employee exiting= employeeRepo.findById((long) id).orElseThrow(()->new RuntimeException("Not found!"));
        return employeeRepo.findById((long) exiting.getEmployeeId());
    }
}
