package com.example.Backend.DTO;

import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class QuestionResponse {

    private Long id;
    private String difficulty;
    private String question;
    private List<String> options;
}
