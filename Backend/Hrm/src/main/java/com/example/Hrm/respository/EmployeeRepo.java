package com.example.Hrm.respository;

import com.example.Hrm.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmployeeRepo extends JpaRepository<Employee, Long> {
    @Query("SELECT COUNT(*) FROM Employee")
    long countAllEmployees();

    Optional<Employee> findById(Long id);
}
