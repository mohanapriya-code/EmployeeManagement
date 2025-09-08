package com.example.Hrm.service;

import com.example.Hrm.model.Request;
import com.example.Hrm.respository.RequestRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RequestService {
   @Autowired
    RequestRepo requestRepo;
    public List<Request> getAllRequest() {
     return requestRepo.findAll();
    }

    public void addAllRequest(Request requests) {
        requestRepo.save(requests);
    }

    public void updateAllRequest(Request requests) {
        requestRepo.save(requests);
    }

    public void deleteAllRequest(long id) {
        Request exiting= (Request) requestRepo.findById(id).orElseThrow(()->new RuntimeException("error!"));
       requestRepo.delete(exiting);
    }
}
