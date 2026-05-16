package com.lms.backend.model;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class TeamLeaveRequest extends LeaveRequest {
    private String employee;
    private String managerComment;
    private LocalDateTime reviewedAt;

    public TeamLeaveRequest() {}

    public TeamLeaveRequest(Long id, String employee, String type, LocalDate startDate, LocalDate endDate, double duration, String status, String reason, LocalDateTime submittedAt, boolean halfDay, String attachment, String managerComment, LocalDateTime reviewedAt) {
        super(id, type, startDate, endDate, duration, status, reason, submittedAt, halfDay, attachment);
        this.employee = employee;
        this.managerComment = managerComment;
        this.reviewedAt = reviewedAt;
    }

    public String getEmployee() {
        return employee;
    }

    public void setEmployee(String employee) {
        this.employee = employee;
    }

    public String getManagerComment() {
        return managerComment;
    }

    public void setManagerComment(String managerComment) {
        this.managerComment = managerComment;
    }

    public LocalDateTime getReviewedAt() {
        return reviewedAt;
    }

    public void setReviewedAt(LocalDateTime reviewedAt) {
        this.reviewedAt = reviewedAt;
    }
}
