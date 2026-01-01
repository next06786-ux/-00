package com.fanclub.controller;

import com.fanclub.entity.News;
import com.fanclub.repository.NewsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/news")
@RequiredArgsConstructor
public class NewsController {
    private final NewsRepository newsRepository;
    
    @GetMapping
    public List<News> getAll() {
        return newsRepository.findAllByOrderByPublishDateDesc();
    }
    
    @GetMapping("/{id}")
    public News getById(@PathVariable Long id) {
        return newsRepository.findById(id).orElse(null);
    }
    
    @GetMapping("/search")
    public List<News> search(@RequestParam String keyword) {
        return newsRepository.findByTitleContainingOrSummaryContaining(keyword, keyword);
    }
}
