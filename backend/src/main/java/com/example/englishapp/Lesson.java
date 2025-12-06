package com.example.englishapp;

import lombok.Data;
import java.util.List;

@Data
public class Lesson {
    private String id;
    private String title;
    private String category; // TOEIC, COMMUNICATION, SAT
    private String description;
    private String imageUrl;
    private String youtubeId;
    private List<String> objectives;
}
