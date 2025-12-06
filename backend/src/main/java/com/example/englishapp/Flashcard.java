package com.example.englishapp;

import lombok.Data;

@Data
public class Flashcard {
    private String id;
    private String front;
    private String back;
    private String category;
}
