package com.example.Hrm.controller;


import com.example.Hrm.model.Employee;
import com.example.Hrm.respository.EmployeeRepo;
import com.example.Hrm.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class EmployeeController {
    @Autowired
    EmployeeService employeeService;
    @Autowired
    EmployeeRepo employeeRepo;
    @GetMapping("employee")
    public List<Employee> getEmployee(){
       return employeeService.getEmployeeDetails();
    }
    @PostMapping("employee")
    public String addEmployee(@RequestBody Employee employee){
        employeeService.addEmployeeDetails(employee);
        return "Added";
    }
    @GetMapping("employee/{id}")
    public Optional<Employee> getEmployee(@PathVariable int id){
       return employeeService.getEmployee(id);
    }
    @PostMapping("employee/login")
    public ResponseEntity<?> login(@RequestParam Long employeeId) {
        Optional<Employee> employee = employeeRepo.findById(employeeId);
        if (employee.isPresent()) {
            return ResponseEntity.ok(employee.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Employee not found");
        }
    }
    @GetMapping("employee/count")
    public ResponseEntity<Long> getCountEmployee(){
        Long count=employeeRepo.count();
        return ResponseEntity.ok(count);

    }

    @PutMapping("employee/{id}")
    public String updateEmployee(@PathVariable int id, @RequestBody Employee employee){
        employeeService.updateEmployeeDetails(id, employee);
        return "Updated";
    }
    @DeleteMapping("employee/{id}")
  public  String deleteEmployee(@PathVariable int id){
        employeeService.deleteEmployeeDetails(id);
        return "Deleted";
    }
}
