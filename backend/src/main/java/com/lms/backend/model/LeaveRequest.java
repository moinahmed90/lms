package com.lms.backend.model;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class LeaveRequest {
    private Long id;
    private String type;
    private LocalDate startDate;
    private LocalDate endDate;
    private double duration;
    private String status;
    private String reason;
    private LocalDateTime submittedAt;
    private boolean halfDay;
    private String attachment;

    public LeaveRequest() {}

    public LeaveRequest(Long id, String type, LocalDate startDate, LocalDate endDate, double duration, String status, String reason, LocalDateTime submittedAt, boolean halfDay, String attachment) {
        this.id = id;
        this.type = type;
        this.startDate = startDate;
        this.endDate = endDate;
        this.duration = duration;
        this.status = status;
        this.reason = reason;
        this.submittedAt = submittedAt;
        this.halfDay = halfDay;
        this.attachment = attachment;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public double getDuration() {
        return duration;
    }

    public void setDuration(double duration) {
        this.duration = duration;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public boolean isHalfDay() {
        return halfDay;
    }

    public void setHalfDay(boolean halfDay) {
        this.halfDay = halfDay;
    }

    public String getAttachment() {
        return attachment;
    }

    public void setAttachment(String attachment) {
        this.attachment = attachment;
    }
}
