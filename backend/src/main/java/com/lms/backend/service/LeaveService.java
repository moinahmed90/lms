package com.lms.backend.service;

import com.lms.backend.model.Activity;
import com.lms.backend.model.Holiday;
import com.lms.backend.model.LeaveDecision;
import com.lms.backend.model.LeaveRequest;
import com.lms.backend.model.TeamLeaveRequest;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class LeaveService {
    private final AtomicLong requestId = new AtomicLong(100);
    private List<LeaveRequest> requests;
    private List<TeamLeaveRequest> teamRequests;
    private List<Holiday> holidays;
    private List<Activity> activities;
    private double totalBalance;
    private double casualBalance;
    private double sickBalance;
    private double otherBalance;

    @PostConstruct
    public void init() {
        this.requests = new ArrayList<>();
        this.teamRequests = new ArrayList<>();
        this.holidays = new ArrayList<>();
        this.activities = new ArrayList<>();

        this.totalBalance = 24;
        this.casualBalance = 10;
        this.sickBalance = 8;
        this.otherBalance = 6;

        requests.add(new LeaveRequest(requestId.incrementAndGet(), "Casual Leave", LocalDate.of(2026, 5, 20), LocalDate.of(2026, 5, 21), 2, "Pending", "Family event and personal work.", LocalDateTime.of(2026, 5, 10, 9, 20), false, null));
        requests.add(new LeaveRequest(requestId.incrementAndGet(), "Sick Leave", LocalDate.of(2026, 4, 18), LocalDate.of(2026, 4, 18), 0.5, "Approved", "Doctor appointment and recovery.", LocalDateTime.of(2026, 4, 16, 8, 30), true, "medical-note.pdf"));
        requests.add(new LeaveRequest(requestId.incrementAndGet(), "Casual Leave", LocalDate.of(2026, 3, 12), LocalDate.of(2026, 3, 13), 2, "Rejected", "Personal travel plans.", LocalDateTime.of(2026, 3, 7, 12, 10), false, null));

        teamRequests.add(new TeamLeaveRequest(201L, "Priya Sharma", "Casual Leave", LocalDate.of(2026, 5, 22), LocalDate.of(2026, 5, 24), 3, "Pending", "Conference attendance.", LocalDateTime.of(2026, 5, 12, 10, 0), false, null, null, null));
        teamRequests.add(new TeamLeaveRequest(202L, "Daniel Lee", "Sick Leave", LocalDate.of(2026, 5, 14), LocalDate.of(2026, 5, 15), 2, "Approved", "Health recovery.", LocalDateTime.of(2026, 5, 10, 8, 40), false, null, "Take care and share updates.", LocalDateTime.of(2026, 5, 11, 14, 20)));
        teamRequests.add(new TeamLeaveRequest(203L, "Sara Ahmed", "Sick Leave", LocalDate.of(2026, 5, 25), LocalDate.of(2026, 5, 25), 1, "Pending", "Medical checkup.", LocalDateTime.of(2026, 5, 13, 13, 15), false, null, null, null));

        holidays.add(new Holiday(1L, "Independence Day", LocalDate.of(2026, 8, 15)));
        holidays.add(new Holiday(2L, "Labor Day", LocalDate.of(2026, 9, 1)));
        holidays.add(new Holiday(3L, "Festival Holiday", LocalDate.of(2026, 10, 21)));

        activities.add(new Activity(1L, "Leave applied for Casual Leave", "2 hours ago", "Pending"));
        activities.add(new Activity(2L, "Sick leave approved by manager", "1 day ago", "Approved"));
        activities.add(new Activity(3L, "Rejected: Annual leave request", "3 days ago", "Rejected"));
    }

    public List<LeaveRequest> getRequests() {
        return requests;
    }

    public List<TeamLeaveRequest> getTeamRequests() {
        return teamRequests;
    }

    public List<Holiday> getHolidays() {
        return holidays;
    }

    public List<Activity> getActivities() {
        return activities;
    }

    public Balance getBalance() {
        return new Balance(totalBalance, casualBalance, sickBalance, otherBalance);
    }

    public Summary getSummary() {
        long pending = requests.stream().filter(r -> "Pending".equalsIgnoreCase(r.getStatus())).count();
        long approved = requests.stream().filter(r -> "Approved".equalsIgnoreCase(r.getStatus())).count();
        long rejected = requests.stream().filter(r -> "Rejected".equalsIgnoreCase(r.getStatus())).count();
        return new Summary(pending, approved, rejected);
    }

    public LeaveRequest createRequest(LeaveRequest request) {
        request.setId(requestId.incrementAndGet());
        request.setSubmittedAt(LocalDateTime.now());
        request.setStatus("Pending");
        requests.add(0, request);
        activities.add(0, new Activity((long) (activities.size() + 1), "Leave applied for " + request.getType(), "Just now", "Pending"));
        return request;
    }

    public Optional<TeamLeaveRequest> decideTeamRequest(Long id, LeaveDecision decision) {
        Optional<TeamLeaveRequest> found = teamRequests.stream().filter(req -> req.getId().equals(id)).findFirst();
        found.ifPresent(req -> {
            req.setStatus(decision.getStatus());
            req.setManagerComment(decision.getManagerComment());
            req.setReviewedAt(LocalDateTime.now());
            if ("Approved".equalsIgnoreCase(decision.getStatus())) {
                if ("Casual Leave".equalsIgnoreCase(req.getType())) {
                    casualBalance = Math.max(0, casualBalance - req.getDuration());
                } else if ("Sick Leave".equalsIgnoreCase(req.getType())) {
                    sickBalance = Math.max(0, sickBalance - req.getDuration());
                } else {
                    otherBalance = Math.max(0, otherBalance - req.getDuration());
                }
                totalBalance = Math.max(0, totalBalance - req.getDuration());
            }
        });
        return found;
    }

    public static class Balance {
        private double total;
        private double casual;
        private double sick;
        private double other;

        public Balance(double total, double casual, double sick, double other) {
            this.total = total;
            this.casual = casual;
            this.sick = sick;
            this.other = other;
        }

        public double getTotal() {
            return total;
        }

        public double getCasual() {
            return casual;
        }

        public double getSick() {
            return sick;
        }

        public double getOther() {
            return other;
        }
    }

    public static class Summary {
        private long pending;
        private long approved;
        private long rejected;

        public Summary(long pending, long approved, long rejected) {
            this.pending = pending;
            this.approved = approved;
            this.rejected = rejected;
        }

        public long getPending() {
            return pending;
        }

        public long getApproved() {
            return approved;
        }

        public long getRejected() {
            return rejected;
        }
    }
}
