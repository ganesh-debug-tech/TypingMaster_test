package com.typingtest.repository;

import com.typingtest.model.TextContent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TextContentRepository extends JpaRepository<TextContent, Long> {

    List<TextContent> findByCategory(String category);

    List<TextContent> findByCategoryAndDifficulty(String category, String difficulty);

    @Query("SELECT t FROM TextContent t WHERE t.category = :category ORDER BY FUNCTION('RAND') LIMIT 1")
    TextContent findRandomByCategory(String category);

    @Query("SELECT t FROM TextContent t WHERE t.category = :category AND t.difficulty = :difficulty ORDER BY FUNCTION('RAND') LIMIT 1")
    TextContent findRandomByCategoryAndDifficulty(String category, String difficulty);
}
