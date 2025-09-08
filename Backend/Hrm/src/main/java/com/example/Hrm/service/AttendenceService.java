package com.example.Hrm.service;


import com.example.Hrm.model.Attendence;
import com.example.Hrm.respository.AttendenceRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class AttendenceService {
    @Autowired
    AttendenceRepo attendenceRepo;
    public List<Attendence> getAttendance() {
        return  attendenceRepo.findAll();
    }

    public void addOrUpdateAttendance(int employeeId, String employeeName, String department, Date employeeDate, String employeeStatus) {
        Optional<Attendence> existing = attendenceRepo.findByEmployeeIdAndEmployeeDate(employeeId, employeeDate);

        Attendence attendance;
        if (existing.isPresent()) {
            attendance = existing.get();
            attendance.setEmployeeStatus(employeeStatus);  // update status or other fields
        } else {
            attendance = new Attendence();
            attendance.setEmployeeId(employeeId);
            attendance.setEmployeeName(employeeName);
            attendance.setDepartment(department);
            attendance.setEmployeeDate(employeeDate);
            attendance.setEmployeeStatus(employeeStatus);
        }
        attendenceRepo.save(attendance);
    }

}
