package com.example.Hrm.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Data
@Entity
public class Attendence {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private int employeeId;
    private String employeeName;
    private String department;

    @Temporal(TemporalType.DATE)
    private Date employeeDate;

    private String employeeStatus;

    public Attendence( int employeeId, String employeeName, String department, Date employeeDate, String employeeStatus) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.department = department;
        this.employeeDate = employeeDate;
        this.employeeStatus = employeeStatus;
    }

    public Attendence() {
    }
}
