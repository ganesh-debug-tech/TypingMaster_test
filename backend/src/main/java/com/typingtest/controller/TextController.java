package com.typingtest.controller;

import com.typingtest.model.TextContent;
import com.typingtest.service.TextService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/texts")
@CrossOrigin(origins = "http://localhost:5173")
public class TextController {

    @Autowired
    private TextService textService;

    @GetMapping("/random")
    public ResponseEntity<TextContent> getRandomText(
            @RequestParam(defaultValue = "quotes") String category,
            @RequestParam(required = false) String difficulty) {
        TextContent text;
        if (difficulty != null && !difficulty.isEmpty()) {
            text = textService.getRandomText(category, difficulty);
        } else {
            text = textService.getRandomText(category);
        }
        if (text == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(text);
    }

    @GetMapping
    public ResponseEntity<List<TextContent>> getAllTexts() {
        return ResponseEntity.ok(textService.getAllTexts());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<TextContent>> getTextsByCategory(@PathVariable String category) {
        return ResponseEntity.ok(textService.getTextsByCategory(category));
    }

    @PostMapping
    public ResponseEntity<TextContent> addText(@RequestBody TextContent text) {
        return ResponseEntity.ok(textService.addText(text));
    }
}
