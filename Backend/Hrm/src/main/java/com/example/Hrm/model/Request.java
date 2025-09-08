package com.example.Hrm.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

import java.util.Date;

@Entity
public class Request {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) private long requestId;
    private String requestType;
    private int employeeId;
    private String employeeName;
    private String reason;
    private String date;
    private String status;

    public Request(int employeeId, String employeeName, String reason, String date, String requestType, String status) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.reason = reason;
        this.date = date;
        this.requestType = requestType;
        this.status=status;
    }

    public Request() {
    }

    public void setRequestId(long requestId) {
        this.requestId = requestId;
    }

    public void setRequestType(String requestType) {
        this.requestType = requestType;
    }

    public void setEmployeeId(int employeeId) {
        this.employeeId = employeeId;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public long getRequestId() {
        return requestId;
    }

    public String getRequestType() {
        return requestType;
    }

    public int getEmployeeId() {
        return employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public String getReason() {
        return reason;
    }

    public String getDate() {
        return date;
    }

    public String getStatus() {
        return status;
    }
}
