package com.lms.backend.model;

public class Activity {
    private Long id;
    private String title;
    private String time;
    private String status;

    public Activity() {}

    public Activity(Long id, String title, String time, String status) {
        this.id = id;
        this.title = title;
        this.time = time;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getTime() {
        return time;
    }

    public void setTime(String time) {
        this.time = time;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
