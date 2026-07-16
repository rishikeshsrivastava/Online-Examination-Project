package com.example.Backend.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.Backend.DTO.AIQuestion;

@Service
public class ExamSessionService {
        private final Map<Long, AIQuestion> questions =
            new HashMap<>();

    public void saveQuestion(
            Long id,
            AIQuestion question
    ) {
        questions.put(id, question);
    }

    public AIQuestion getQuestion(
            Long id
    ) {
        return questions.get(id);
    }
}
