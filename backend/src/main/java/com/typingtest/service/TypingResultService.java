package com.typingtest.service;

import com.typingtest.dto.TypingTestRequest;
import com.typingtest.model.TypingResult;
import com.typingtest.model.User;
import com.typingtest.repository.TypingResultRepository;
import com.typingtest.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TypingResultService {

    @Autowired
    private TypingResultRepository typingResultRepository;

    @Autowired
    private UserRepository userRepository;

    public TypingResult saveResult(TypingTestRequest request, Long userId) {
        TypingResult result = new TypingResult(
            request.getPlayerName(),
            request.getWpm(),
            request.getAccuracy(),
            request.getTimeSeconds(),
            request.getCategory(),
            request.getDifficulty(),
            request.getTotalCharacters(),
            request.getCorrectCharacters()
        );

        if (userId != null) {
            userRepository.findById(userId).ifPresent(result::setUser);
        }

        return typingResultRepository.save(result);
    }

    public List<TypingResult> getLeaderboard(int limit) {
        return typingResultRepository.findTopScores(limit);
    }

    public List<TypingResult> getLeaderboardByCategory(String category, int limit) {
        return typingResultRepository.findTopScoresByCategory(category, limit);
    }

    public List<TypingResult> getLeaderboardByDifficulty(String difficulty, int limit) {
        return typingResultRepository.findTopScoresByDifficulty(difficulty, limit);
    }

    public List<TypingResult> getPlayerBestScores(String playerName, int limit) {
        return typingResultRepository.findPlayerBestScores(playerName, limit);
    }

    public List<TypingResult> getPlayerRecentScores(String playerName) {
        return typingResultRepository.findByPlayerNameOrderByCreatedAtDesc(playerName);
    }

    public List<TypingResult> getUserScores(Long userId) {
        return typingResultRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<TypingResult> getUserBestScores(Long userId, int limit) {
        return typingResultRepository.findUserBestScores(userId, limit);
    }
}
