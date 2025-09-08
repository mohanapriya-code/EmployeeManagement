package com.example.Hrm.controller;

import com.example.Hrm.model.Department;
import com.example.Hrm.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class DepartmentController {
    @Autowired
    DepartmentService departmentService;


    @GetMapping("department")
    public List<Department> departments(){
        return departmentService.getAllDepartments();
    }
    @PostMapping("department")
    public String addDepartment(@RequestBody Department data){
        departmentService.addDepartmentDetails(data);
        return "Added";
    }
    @PutMapping("department")
    public String updateDepartment(@RequestBody Department data){
        departmentService.updateDepartmentDetails(data);
        return "updated";
    }
    @DeleteMapping("department/{id}")
    public String deleteDepartment(@PathVariable int id){
        departmentService.deleteDepartmentdetails(id);
        return "deleted";
    }
}
