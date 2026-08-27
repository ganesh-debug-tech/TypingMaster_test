package com.typingtest.repository;

import com.typingtest.model.TypingResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TypingResultRepository extends JpaRepository<TypingResult, Long> {

    // Top scores by WPM for leaderboard
    @Query("SELECT t FROM TypingResult t ORDER BY t.wpm DESC, t.accuracy DESC LIMIT :limit")
    List<TypingResult> findTopScores(int limit);

    // Top scores by category
    @Query("SELECT t FROM TypingResult t WHERE t.category = :category ORDER BY t.wpm DESC, t.accuracy DESC LIMIT :limit")
    List<TypingResult> findTopScoresByCategory(String category, int limit);

    // Top scores by difficulty
    @Query("SELECT t FROM TypingResult t WHERE t.difficulty = :difficulty ORDER BY t.wpm DESC, t.accuracy DESC LIMIT :limit")
    List<TypingResult> findTopScoresByDifficulty(String difficulty, int limit);

    // Player's best scores
    @Query("SELECT t FROM TypingResult t WHERE t.playerName = :playerName ORDER BY t.wpm DESC LIMIT :limit")
    List<TypingResult> findPlayerBestScores(String playerName, int limit);

    // Player's recent scores
    List<TypingResult> findByPlayerNameOrderByCreatedAtDesc(String playerName);

    // User's scores
    List<TypingResult> findByUserIdOrderByCreatedAtDesc(Long userId);

    // User's best scores
    @Query("SELECT t FROM TypingResult t WHERE t.user.id = :userId ORDER BY t.wpm DESC LIMIT :limit")
    List<TypingResult> findUserBestScores(Long userId, int limit);
}
