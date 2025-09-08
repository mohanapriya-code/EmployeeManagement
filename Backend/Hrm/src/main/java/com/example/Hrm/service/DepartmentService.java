package com.example.Hrm.service;

import com.example.Hrm.model.Department;
import com.example.Hrm.respository.DepartmentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class DepartmentService {
    @Autowired
    DepartmentRepo departmentRepo;
    public List<Department> getAllDepartments() {
        return departmentRepo.findAll();
    }

    public void addDepartmentDetails(Department data) {
         departmentRepo.save(data);
    }

    public void updateDepartmentDetails(Department data) {
        departmentRepo.save(data);
    }

    public void deleteDepartmentdetails(int id) {
        Department exit=departmentRepo.findById(id).orElseThrow(()->new RuntimeException(("Error!")));
        departmentRepo.delete(exit);
    }
}
