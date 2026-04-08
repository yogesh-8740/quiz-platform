package com.quiz.dto;

import java.time.LocalDateTime;
import java.util.List;

public class ResultDTO {
    private Long id;
    private String username;
    private int score;
    private int totalQuestions;
    private Long quizId;
    private String quizTitle;
    private LocalDateTime attemptedAt;
    private double percentage;
    private List<ReviewQuestionDTO> reviewQuestions;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public int getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(int totalQuestions) { this.totalQuestions = totalQuestions; }

    public Long getQuizId() { return quizId; }
    public void setQuizId(Long quizId) { this.quizId = quizId; }

    public String getQuizTitle() { return quizTitle; }
    public void setQuizTitle(String quizTitle) { this.quizTitle = quizTitle; }

    public LocalDateTime getAttemptedAt() { return attemptedAt; }
    public void setAttemptedAt(LocalDateTime attemptedAt) { this.attemptedAt = attemptedAt; }

    public double getPercentage() { return percentage; }
    public void setPercentage(double percentage) { this.percentage = percentage; }

    public List<ReviewQuestionDTO> getReviewQuestions() { return reviewQuestions; }
    public void setReviewQuestions(List<ReviewQuestionDTO> reviewQuestions) { this.reviewQuestions = reviewQuestions; }
}
