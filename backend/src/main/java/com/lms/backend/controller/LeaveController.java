package com.lms.backend.controller;

import com.lms.backend.model.LeaveDecision;
import com.lms.backend.model.LeaveRequest;
import com.lms.backend.model.TeamLeaveRequest;
import com.lms.backend.service.LeaveService;
import com.lms.backend.service.LeaveService.Balance;
import com.lms.backend.service.LeaveService.Summary;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @GetMapping("/balance")
    public Balance getBalance() {
        return leaveService.getBalance();
    }

    @GetMapping("/summary")
    public Summary getSummary() {
        return leaveService.getSummary();
    }

    @GetMapping("/requests")
    public List<LeaveRequest> getRequests() {
        return leaveService.getRequests();
    }

    @PostMapping("/requests")
    public LeaveRequest createRequest(@RequestBody LeaveRequest request) {
        return leaveService.createRequest(request);
    }

    @GetMapping("/team-requests")
    public List<TeamLeaveRequest> getTeamRequests() {
        return leaveService.getTeamRequests();
    }

    @PutMapping("/team-requests/{id}")
    public ResponseEntity<TeamLeaveRequest> decideTeamRequest(@PathVariable Long id, @RequestBody LeaveDecision decision) {
        return leaveService.decideTeamRequest(id, decision)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/holidays")
    public List<?> getHolidays() {
        return leaveService.getHolidays();
    }

    @GetMapping("/activities")
    public List<?> getActivities() {
        return leaveService.getActivities();
    }
}
