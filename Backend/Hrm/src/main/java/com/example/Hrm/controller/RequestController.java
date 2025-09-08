package com.example.Hrm.controller;

import com.example.Hrm.model.Request;
import com.example.Hrm.service.RequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class RequestController {
    @Autowired
    RequestService requestService;
    @GetMapping("requests")
    public List<Request> getrequest(){
        return requestService.getAllRequest();
    }
    @PostMapping("requests")
    public String addRequest(@RequestBody Request requests){
        requestService.addAllRequest(requests);
        return "added";
    }
    @PutMapping("requests")
    public String updateRequest(@RequestBody Request requests){
        requestService.updateAllRequest(requests);
        return "updated";
    }
    @DeleteMapping("requests/{id}")
    public String deleteRequest(@PathVariable long id){
        requestService.deleteAllRequest(id);
        return "deleted";
    }
}
