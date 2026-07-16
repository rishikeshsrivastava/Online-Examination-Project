package com.example.Backend.service;

//import java.net.http.HttpHeaders;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import com.fasterxml.jackson.core.type.TypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.example.Backend.DTO.AIQuestion;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class AIQuestionService {
    @Value("${openrouter.api.key}")
    private String apiKey;

    @Value("${openrouter.model}")
    private String model;

    @Value("${openrouter.url}")
    private String url;

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public AIQuestionService(RestTemplate restTemplate, ObjectMapper objectMapper) {
        this.restTemplate = restTemplate;
        this.objectMapper = objectMapper;
    }

    

    private String buildPrompt(String subject) {

    return """
        Generate 10 multiple-choice questions about %s.

        Rules:
        - Every question must be related to %s only.
        - Do not include questions from any other programming language.
        - Mix Easy, Medium, and Hard difficulties.
        - Exactly 4 options per question.
        - The options field MUST be a JSON array of strings.
        - Correct example:
                "options": [
                        "Option A",
                        "Option B",
                        "Option C",
                        "Option D"
                ]
                Never return: "options": "[1, 2, 3]"
                Never return nested arrays.
                Never return non-string values.
        - correctAnswer must be the index (0-3) of the correct option.
        - Return ONLY valid JSON.
        - No markdown.
        - No explanations.
        - No text before or after the JSON.

        Format:

        [
          {
            "question": "",
            "options": ["", "", "", ""],
            "correctAnswer": 0,
            "difficulty": "Easy"
          }
        ]
        """.formatted(subject, subject);
}

    public List<AIQuestion> generateQuestions(String subject) throws Exception{

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> requestBody = new HashMap<>();

        requestBody.put("model", model);

        List<Map<String, String>> messages = List.of(
                Map.of(
                        "role", "user",
                        "content", buildPrompt(subject)
                )
        );

        requestBody.put("messages", messages);

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(requestBody, headers);

        ResponseEntity<String> response =
                restTemplate.postForEntity(
                        url,
                        request,
                        String.class
                );

        String responseBody = response.getBody();

JsonNode root =
        objectMapper.readTree(responseBody);

String content =
        root.path("choices")
            .get(0)
            .path("message")
            .path("content")
            .asText();

return objectMapper.readValue(
        content,
        new TypeReference<List<AIQuestion>>() {}
);
    }

}
