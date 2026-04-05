package com.quiz.dto;

import java.util.Map;

public class SubmitAnswerRequest {
    private Long quizId;
    private String username;
    private Map<Long, String> answers; // questionId -> selected answer

    public Long getQuizId() { return quizId; }
    public void setQuizId(Long quizId) { this.quizId = quizId; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public Map<Long, String> getAnswers() { return answers; }
    public void setAnswers(Map<Long, String> answers) { this.answers = answers; }
}
