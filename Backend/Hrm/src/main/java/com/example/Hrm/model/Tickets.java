package com.example.Hrm.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity
public class Tickets {
    @Id

    int ticketId;
    int employeeID;
    String employeeName;
    String ticketQuery;

    public Tickets() {
    }

    public Tickets(int ticketId, int employeeID, String employeeName, String ticketQuery) {
        this.ticketId = ticketId;
        this.employeeID = employeeID;
        this.employeeName = employeeName;
        this.ticketQuery = ticketQuery;
    }
}
