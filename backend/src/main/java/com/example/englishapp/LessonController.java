package com.example.englishapp;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/lessons")
public class LessonController {

    private final LessonService lessonService;

    public LessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    @GetMapping("/{category}")
    public List<Lesson> getLessons(@PathVariable String category) {
        return lessonService.getLessonsByCategory(category);
    }

    @GetMapping("/content/flashcards")
    public List<Flashcard> getFlashcards() {
        return lessonService.getFlashcards();
    }

    @GetMapping("/content/quizzes")
    public List<Quiz> getQuizzes() {
        return lessonService.getQuizzes();
    }
}
