package com.example.Hrm.controller;

import com.example.Hrm.model.Attendence;
import com.example.Hrm.service.AttendenceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
public class AttendenceController {
    @Autowired
      AttendenceService attendenceService;
    @GetMapping("/attendence")
    public List<Attendence> attendenceList()
    {
         return attendenceService.getAttendance();
    }
//   @PostMapping("/attendence")
//    public String addAttendence(@RequestParam int employeeId, @RequestParam String employeeName, @RequestParam String department, @RequestParam Date employeeDate, @RequestParam String employeeStatus){
//        attendenceService.addAttendenceDetails(employeeId, employeeName,department,employeeDate,employeeStatus);
//        return "Added";
//   }

    @PostMapping("/attendence")
    public ResponseEntity<String> addAttendance(
            @RequestParam int employeeId,
            @RequestParam String employeeName,
            @RequestParam String department,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date employeeDate,
            @RequestParam String employeeStatus
    ) {
        attendenceService.addOrUpdateAttendance(employeeId, employeeName, department, employeeDate, employeeStatus);
        return ResponseEntity.ok("Attendance saved successfully");
    }

}

