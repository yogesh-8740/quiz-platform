package com.quiz.controller;

import com.quiz.dto.*;
import com.quiz.service.QuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176"})
public class QuizController {

    @Autowired
    private QuizService quizService;

    @PostMapping("/quiz")
    public ResponseEntity<QuizDTO> createQuiz(@RequestBody CreateQuizRequest request) {
        return ResponseEntity.ok(quizService.createQuiz(request));
    }

    @GetMapping("/quiz")
    public ResponseEntity<List<QuizDTO>> getAllQuizzes() {
        return ResponseEntity.ok(quizService.getAllQuizzes());
    }

    @GetMapping("/quiz/{id}")
    public ResponseEntity<QuizDTO> getQuizById(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.getQuizById(id));
    }

    @PostMapping("/question")
    public ResponseEntity<QuestionDTO> addQuestion(@RequestBody CreateQuestionRequest request) {
        return ResponseEntity.ok(quizService.addQuestion(request));
    }

    @PostMapping("/submit")
    public ResponseEntity<ResultDTO> submitQuiz(@RequestBody SubmitAnswerRequest request) {
        return ResponseEntity.ok(quizService.submitQuiz(request));
    }

    @GetMapping("/results")
    public ResponseEntity<List<ResultDTO>> getAllResults() {
        return ResponseEntity.ok(quizService.getAllResults());
    }
}
