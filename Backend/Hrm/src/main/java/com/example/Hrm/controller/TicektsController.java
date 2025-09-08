package com.example.Hrm.controller;

import com.example.Hrm.model.Tickets;
import com.example.Hrm.service.TicketsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

public class TicektsController {
    @Autowired
    TicketsService ticketsService;
    @GetMapping("tickets")
    public List<Tickets> ticketsList(){
       return ticketsService.getTicketDetails();
    }
    @PostMapping("tickets")
    public String addTickets(@RequestBody Tickets ticket){
        ticketsService.addticketsDetails(ticket);
        return "added";
    }
   @DeleteMapping("tickets/{id}")
    public String deleteTickets(@PathVariable int id){
        ticketsService.deleteTicketDetails(id);
        return "deleted";
   }
}
