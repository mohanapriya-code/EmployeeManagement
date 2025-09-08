package com.example.Hrm.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

import java.util.List;

@Data
@Entity
public class Employee {
    @Id int employeeId;
    String employeeName;
    int employeeAge;
    String employeeDob;
    String employeeDepartment;
    Long employeeSalary;
    String employeePosition;
    String employeeAccountNo;
    String employeeAadhaarNo;
    String employeeDateOfJoining;
    String employeeStatus;

    public Employee() {
    }

    public Employee(int employeeId, String employeeName, int employeeAge, String employeeDob, String employeeDepartment, Long employeeSalary, String employeePosition, String employeeAccountNo, String employeeAadhaarNo, String employeeDateOfJoining, String employeeStatus) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.employeeAge = employeeAge;
        this.employeeDob = employeeDob;
        this.employeeDepartment = employeeDepartment;
        this.employeeSalary = employeeSalary;
        this.employeePosition = employeePosition;
        this.employeeAccountNo = employeeAccountNo;
        this.employeeAadhaarNo = employeeAadhaarNo;
        this.employeeDateOfJoining = employeeDateOfJoining;
        this.employeeStatus = employeeStatus;
    }


}

