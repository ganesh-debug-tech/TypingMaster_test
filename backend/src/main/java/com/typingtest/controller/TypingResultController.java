package com.typingtest.controller;

import com.typingtest.dto.TypingTestRequest;
import com.typingtest.model.TypingResult;
import com.typingtest.service.TypingResultService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:5173")
public class TypingResultController {

    @Autowired
    private TypingResultService typingResultService;

    @PostMapping
    public ResponseEntity<TypingResult> saveResult(@Valid @RequestBody TypingTestRequest request) {
        Long userId = getUserIdFromAuth();
        return ResponseEntity.ok(typingResultService.saveResult(request, userId));
    }

    @GetMapping("/leaderboard")
    public ResponseEntity<List<TypingResult>> getLeaderboard(
            @RequestParam(defaultValue = "10") int limit) {
        return ResponseEntity.ok(typingResultService.getLeaderboard(limit));
    }

    @GetMapping("/leaderboard/category/{category}")
    public ResponseEntity<List<TypingResult>> getLeaderboardByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "10") int limit) {
        return ResponseEntity.ok(typingResultService.getLeaderboardByCategory(category, limit));
    }

    @GetMapping("/leaderboard/difficulty/{difficulty}")
    public ResponseEntity<List<TypingResult>> getLeaderboardByDifficulty(
            @PathVariable String difficulty,
            @RequestParam(defaultValue = "10") int limit) {
        return ResponseEntity.ok(typingResultService.getLeaderboardByDifficulty(difficulty, limit));
    }

    @GetMapping("/player/{playerName}")
    public ResponseEntity<List<TypingResult>> getPlayerScores(@PathVariable String playerName) {
        return ResponseEntity.ok(typingResultService.getPlayerRecentScores(playerName));
    }

    @GetMapping("/player/{playerName}/best")
    public ResponseEntity<List<TypingResult>> getPlayerBestScores(
            @PathVariable String playerName,
            @RequestParam(defaultValue = "10") int limit) {
        return ResponseEntity.ok(typingResultService.getPlayerBestScores(playerName, limit));
    }

    @GetMapping("/my/scores")
    public ResponseEntity<List<TypingResult>> getMyScores() {
        Long userId = getUserIdFromAuth();
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(typingResultService.getUserScores(userId));
    }

    @GetMapping("/my/best")
    public ResponseEntity<List<TypingResult>> getMyBestScores(
            @RequestParam(defaultValue = "10") int limit) {
        Long userId = getUserIdFromAuth();
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(typingResultService.getUserBestScores(userId, limit));
    }

    private Long getUserIdFromAuth() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getDetails() instanceof Long) {
            return (Long) auth.getDetails();
        }
        return null;
    }
}
