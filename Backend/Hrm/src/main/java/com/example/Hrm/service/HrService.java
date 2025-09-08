package com.example.Hrm.service;

import com.example.Hrm.model.HrList;
import com.example.Hrm.respository.HrRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HrService {
      @Autowired
    HrRepo hrRepo;
    public List<HrList> getAllHrList() {
        return hrRepo.findAll();
    }
    public void addAllHrList(HrList list) {
        hrRepo.save(list);
    }
}
