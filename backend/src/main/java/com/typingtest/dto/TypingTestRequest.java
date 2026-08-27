package com.typingtest.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class TypingTestRequest {

    @NotBlank(message = "Player name is required")
    private String playerName;

    @NotNull(message = "WPM is required")
    @Positive(message = "WPM must be positive")
    private Integer wpm;

    @NotNull(message = "Accuracy is required")
    private Double accuracy;

    @NotNull(message = "Time in seconds is required")
    @Positive(message = "Time must be positive")
    private Integer timeSeconds;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Difficulty is required")
    private String difficulty;

    @NotNull(message = "Total characters is required")
    private Integer totalCharacters;

    @NotNull(message = "Correct characters is required")
    private Integer correctCharacters;

    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }

    public Integer getWpm() { return wpm; }
    public void setWpm(Integer wpm) { this.wpm = wpm; }

    public Double getAccuracy() { return accuracy; }
    public void setAccuracy(Double accuracy) { this.accuracy = accuracy; }

    public Integer getTimeSeconds() { return timeSeconds; }
    public void setTimeSeconds(Integer timeSeconds) { this.timeSeconds = timeSeconds; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public Integer getTotalCharacters() { return totalCharacters; }
    public void setTotalCharacters(Integer totalCharacters) { this.totalCharacters = totalCharacters; }

    public Integer getCorrectCharacters() { return correctCharacters; }
    public void setCorrectCharacters(Integer correctCharacters) { this.correctCharacters = correctCharacters; }
}
