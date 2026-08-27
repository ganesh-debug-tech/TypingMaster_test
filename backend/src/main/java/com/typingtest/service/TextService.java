package com.typingtest.service;

import com.typingtest.model.TextContent;
import com.typingtest.repository.TextContentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TextService {

    @Autowired
    private TextContentRepository textContentRepository;

    public TextContent getRandomText(String category) {
        return textContentRepository.findRandomByCategory(category);
    }

    public TextContent getRandomText(String category, String difficulty) {
        return textContentRepository.findRandomByCategoryAndDifficulty(category, difficulty);
    }

    public List<TextContent> getAllTexts() {
        return textContentRepository.findAll();
    }

    public List<TextContent> getTextsByCategory(String category) {
        return textContentRepository.findByCategory(category);
    }

    public List<TextContent> getTextsByCategoryAndDifficulty(String category, String difficulty) {
        return textContentRepository.findByCategoryAndDifficulty(category, difficulty);
    }

    public TextContent addText(TextContent text) {
        return textContentRepository.save(text);
    }
}
