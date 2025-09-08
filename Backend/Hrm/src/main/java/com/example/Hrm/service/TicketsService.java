package com.example.Hrm.service;

import com.example.Hrm.model.Tickets;
import com.example.Hrm.respository.TicketsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketsService {
    @Autowired
    TicketsRepo ticketsRepo;
    public List<Tickets> getTicketDetails() {
        return ticketsRepo.findAll();
    }

    public void addticketsDetails(Tickets ticket) {
        ticketsRepo.save(ticket);
    }

    public void deleteTicketDetails(int id) {
        Tickets exit=ticketsRepo.findById(id).orElseThrow(()->new RuntimeException("Error!"));
        ticketsRepo.delete(exit);
    }
}
