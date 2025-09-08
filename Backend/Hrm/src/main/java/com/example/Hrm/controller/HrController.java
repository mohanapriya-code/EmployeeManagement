package com.example.Hrm.controller;

import com.example.Hrm.model.HrList;
import com.example.Hrm.service.HrService;
import jakarta.persistence.Entity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
@RestController

public class HrController {
    @Autowired
    HrService hrService;
    @GetMapping("hr")
    public List<HrList> getHrList(){
        return hrService.getAllHrList();
    }
   @PostMapping("hr")
    public String addHrList(@RequestBody HrList list){
        hrService.addAllHrList(list);
        return "added";
   }
}
