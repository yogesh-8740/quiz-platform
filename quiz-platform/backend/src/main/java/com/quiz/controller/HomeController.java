package com.quiz.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176"})
public class HomeController {

    @GetMapping(value = "/", produces = "text/html")
    public String home() {
        return "<!DOCTYPE html>"
                + "<html lang=\"en\">"
                + "<head><meta charset=\"UTF-8\"><title>Quiz Platform API</title></head>"
                + "<body style=\"font-family:Arial,Helvetica,sans-serif;margin:40px;\">"
                + "<h1>Quiz Platform Backend</h1>"
                + "<p>The backend is running. Use the API endpoints below:</p>"
                + "<ul>"
                + "<li><strong>GET /api</strong> - API status and route list</li>"
                + "<li><strong>GET /api/routes</strong> - JSON route details only</li>"
                + "<li><strong>GET /api/quiz</strong> - List all quizzes</li>"
                + "<li><strong>GET /api/quiz/{id}</strong> - Quiz details by ID</li>"
                + "<li><strong>POST /api/quiz</strong> - Create a new quiz</li>"
                + "<li><strong>POST /api/question</strong> - Add a question</li>"
                + "<li><strong>POST /api/submit</strong> - Submit answers for grading</li>"
                + "<li><strong>GET /api/results</strong> - List all results</li>"
                + "</ul>"
                + "<p>Open <a href=\"/api\">/api</a> for JSON status and route metadata.</p>"
                + "</body></html>";
    }

    @GetMapping("/api")
    public Map<String, Object> apiRoot() {
        return Map.of(
                "status", "ok",
                "message", "Quiz API is available.",
                "routes", getApiRoutes()
        );
    }

    @GetMapping("/api/routes")
    public Map<String, Object> apiRoutes() {
        return Map.of(
                "status", "ok",
                "routes", getApiRoutes()
        );
    }

    private List<Map<String, String>> getApiRoutes() {
        return List.of(
                Map.of("path", "/api/quiz", "method", "GET", "description", "List all quizzes"),
                Map.of("path", "/api/quiz/{id}", "method", "GET", "description", "Get quiz details by id"),
                Map.of("path", "/api/quiz", "method", "POST", "description", "Create a new quiz"),
                Map.of("path", "/api/question", "method", "POST", "description", "Add a question to a quiz"),
                Map.of("path", "/api/submit", "method", "POST", "description", "Submit answers for grading"),
                Map.of("path", "/api/results", "method", "GET", "description", "List all result summaries")
        );
    }
}
