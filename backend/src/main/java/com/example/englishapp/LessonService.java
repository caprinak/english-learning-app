package com.example.englishapp;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.core.io.ClassPathResource;
import java.io.IOException;
import java.util.Collections;
import java.util.List;

@Service
public class LessonService {

    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<Lesson> getLessonsByCategory(String category) {
        try {
            ClassPathResource resource = new ClassPathResource("data/" + category.toLowerCase() + ".json");
            if (!resource.exists()) {
                return Collections.emptyList();
            }
            return objectMapper.readValue(resource.getInputStream(), new TypeReference<List<Lesson>>() {});
        } catch (IOException e) {
            e.printStackTrace();
            return Collections.emptyList();
        }
    }

    public List<Flashcard> getFlashcards() {
        try {
            ClassPathResource resource = new ClassPathResource("data/flashcards.json");
            if (!resource.exists()) return Collections.emptyList();
            return objectMapper.readValue(resource.getInputStream(), new TypeReference<List<Flashcard>>() {});
        } catch (IOException e) {
            e.printStackTrace();
            return Collections.emptyList();
        }
    }

    public List<Quiz> getQuizzes() {
        try {
            ClassPathResource resource = new ClassPathResource("data/quizzes.json");
            if (!resource.exists()) return Collections.emptyList();
            return objectMapper.readValue(resource.getInputStream(), new TypeReference<List<Quiz>>() {});
        } catch (IOException e) {
            e.printStackTrace();
            return Collections.emptyList();
        }
    }
}
