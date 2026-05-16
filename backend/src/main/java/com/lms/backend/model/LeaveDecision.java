package com.lms.backend.model;

public class LeaveDecision {
    private String status;
    private String managerComment;

    public LeaveDecision() {}

    public LeaveDecision(String status, String managerComment) {
        this.status = status;
        this.managerComment = managerComment;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getManagerComment() {
        return managerComment;
    }

    public void setManagerComment(String managerComment) {
        this.managerComment = managerComment;
    }
}
