package com.example.Backend.DTO;

import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ExamSubmissionRequest {
    private List<UserAnswer> answers;
    private String subject;
}
