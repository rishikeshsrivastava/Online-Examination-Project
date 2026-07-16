package com.example.Backend.Controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Backend.DTO.AIQuestion;
import com.example.Backend.DTO.ExamSubmissionRequest;
import com.example.Backend.DTO.QuestionResponse;
import com.example.Backend.DTO.ResultResponse;
import com.example.Backend.DTO.UserAnswer;
import com.example.Backend.Entity.ExamAttempt;
import com.example.Backend.Repository.ExamAttemptRepository;
import com.example.Backend.service.AIQuestionService;
import com.example.Backend.service.ExamSessionService;

@RestController
@RequestMapping("/api/exams")
public class ExamController {

private final AIQuestionService aiQuestionService;
private final ExamSessionService examSessionService;
private final ExamAttemptRepository examAttemptRepository;

public ExamController(AIQuestionService aiQuestionService, ExamSessionService examSessionService, ExamAttemptRepository examAttemptRepository) {
    this.aiQuestionService = aiQuestionService;
    this.examSessionService = examSessionService;
    this.examAttemptRepository = examAttemptRepository;
}

    @GetMapping("/{subject}/questions")
    public List<QuestionResponse> getQuestions(@PathVariable String subject) throws Exception {

        List<AIQuestion> questions = aiQuestionService.generateQuestions(subject);

        List<QuestionResponse> response = new ArrayList<>();

        long id = 1;

        for (AIQuestion question : questions) {

            QuestionResponse dto = new QuestionResponse();

            dto.setId(id);
            dto.setQuestion(question.getQuestion());
            dto.setOptions(question.getOptions());
            dto.setDifficulty(question.getDifficulty());
            examSessionService.saveQuestion(id, question);
            response.add(dto);

            id++;
        }
        return response;
    }
    @PostMapping("/submit")
    public ResultResponse submitExam(@RequestBody ExamSubmissionRequest request) {

        int score = 0;

        for (UserAnswer answer : request.getAnswers()) {

            AIQuestion question =
                    examSessionService.getQuestion(
                            answer.getQuestionId()
                    );

            if (question != null &&
                question.getCorrectAnswer()
                        .equals(answer.getSelectedAnswer())) {

                score++;
            }
        }

        int totalQuestions = request.getAnswers().size();

        double percentage = ((double) score / totalQuestions) * 100;

        ExamAttempt attempt =  new ExamAttempt();

        attempt.setSubject(
        request.getSubject()
        );

        attempt.setScore(score);

        attempt.setTotalQuestions(
                totalQuestions
        );

        attempt.setPercentage(
                percentage
        );

        attempt.setAttemptDate(LocalDateTime.now());
        examAttemptRepository.save(attempt);
        return new ResultResponse(
                score,
                totalQuestions,
                percentage
        );
    }
}
