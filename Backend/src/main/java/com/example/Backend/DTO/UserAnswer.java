package com.example.Backend.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserAnswer {
    private Long questionId;
    private Integer selectedAnswer;
}
