package com.example.englishapp;

import lombok.Data;
import java.util.List;

@Data
public class Quiz {
    private String id;
    private String question;
    private List<String> options;
    private String correctAnswer;
    private String type; // MULTIPLE_CHOICE, FILL_BLANK
}
