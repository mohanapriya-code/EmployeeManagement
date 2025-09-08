package com.example.Hrm.respository;

import com.example.Hrm.model.HrList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HrRepo extends JpaRepository<HrList, Integer> {
}
