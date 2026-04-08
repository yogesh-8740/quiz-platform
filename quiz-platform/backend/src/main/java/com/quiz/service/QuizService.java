package com.quiz.service;

import com.quiz.dto.*;
import com.quiz.model.*;
import com.quiz.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class QuizService {

    @Autowired
    private QuizRepository quizRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private ResultRepository resultRepository;

    public QuizDTO createQuiz(CreateQuizRequest request) {
        Quiz quiz = new Quiz();
        quiz.setTitle(request.getTitle());
        quiz.setDescription(request.getDescription());
        Quiz saved = quizRepository.save(quiz);
        return toQuizDTO(saved, false);
    }

    public List<QuizDTO> getAllQuizzes() {
        return quizRepository.findAll().stream()
                .map(q -> toQuizDTO(q, false))
                .collect(Collectors.toList());
    }

    public QuizDTO getQuizById(Long id) {
        Quiz quiz = quizRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Quiz not found with id: " + id));
        return toQuizDTO(quiz, true);
    }

    public QuestionDTO addQuestion(CreateQuestionRequest request) {
        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow(() -> new RuntimeException("Quiz not found"));
        Question question = new Question();
        question.setQuestionText(request.getQuestionText());
        question.setOptions(request.getOptions());
        question.setCorrectAnswer(request.getCorrectAnswer());
        question.setQuiz(quiz);
        Question saved = questionRepository.save(question);
        return toQuestionDTO(saved);
    }

    public ResultDTO submitQuiz(SubmitAnswerRequest request) {
        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow(() -> new RuntimeException("Quiz not found"));
        List<Question> questions = questionRepository.findByQuizId(request.getQuizId());
        int score = 0;
        List<ReviewQuestionDTO> reviewQuestions = new ArrayList<>();

        for (Question q : questions) {
            String submitted = request.getAnswers().get(q.getId());
            boolean correct = submitted != null && submitted.equals(q.getCorrectAnswer());
            if (correct) {
                score++;
            }

            ReviewQuestionDTO review = new ReviewQuestionDTO();
            review.setId(q.getId());
            review.setQuestionText(q.getQuestionText());
            review.setOptions(q.getOptions());
            review.setSelectedAnswer(submitted);
            review.setCorrectAnswer(q.getCorrectAnswer());
            review.setCorrect(correct);
            reviewQuestions.add(review);
        }

        Result result = new Result();
        result.setUsername(request.getUsername());
        result.setScore(score);
        result.setTotalQuestions(questions.size());
        result.setQuizId(quiz.getId());
        result.setQuizTitle(quiz.getTitle());
        result.setAttemptedAt(LocalDateTime.now());
        Result saved = resultRepository.save(result);
        ResultDTO dto = toResultDTO(saved);
        dto.setReviewQuestions(reviewQuestions);
        return dto;
    }

    public List<ResultDTO> getAllResults() {
        return resultRepository.findAll().stream()
                .map(this::toResultDTO)
                .collect(Collectors.toList());
    }

    private QuizDTO toQuizDTO(Quiz quiz, boolean includeQuestions) {
        QuizDTO dto = new QuizDTO();
        dto.setId(quiz.getId());
        dto.setTitle(quiz.getTitle());
        dto.setDescription(quiz.getDescription());
        List<Question> questions = questionRepository.findByQuizId(quiz.getId());
        dto.setQuestionCount(questions.size());
        if (includeQuestions) {
            dto.setQuestions(questions.stream().map(this::toQuestionDTO).collect(Collectors.toList()));
        }
        return dto;
    }

    private QuestionDTO toQuestionDTO(Question q) {
        QuestionDTO dto = new QuestionDTO();
        dto.setId(q.getId());
        dto.setQuestionText(q.getQuestionText());
        dto.setOptions(q.getOptions());
        dto.setQuizId(q.getQuiz().getId());
        return dto;
    }

    private ResultDTO toResultDTO(Result r) {
        ResultDTO dto = new ResultDTO();
        dto.setId(r.getId());
        dto.setUsername(r.getUsername());
        dto.setScore(r.getScore());
        dto.setTotalQuestions(r.getTotalQuestions());
        dto.setQuizId(r.getQuizId());
        dto.setQuizTitle(r.getQuizTitle());
        dto.setAttemptedAt(r.getAttemptedAt());
        double pct = r.getTotalQuestions() > 0 ? Math.round((double) r.getScore() / r.getTotalQuestions() * 10000.0) / 100.0 : 0;
        dto.setPercentage(pct);
        return dto;
    }
}
