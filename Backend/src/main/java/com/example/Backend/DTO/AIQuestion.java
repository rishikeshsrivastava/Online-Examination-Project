package com.example.Backend.DTO;

import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AIQuestion {
    private String question;
    private List<String> options;
    private Integer correctAnswer;
    private String difficulty;
}
