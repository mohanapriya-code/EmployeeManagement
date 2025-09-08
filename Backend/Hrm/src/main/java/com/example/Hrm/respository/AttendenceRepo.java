package com.example.Hrm.respository;

import com.example.Hrm.model.Attendence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.Optional;

@Repository
public interface AttendenceRepo extends JpaRepository<Attendence,Integer>
{
    Optional<Attendence> findByEmployeeIdAndEmployeeDate(int employeeId, Date employeeDate);
}
