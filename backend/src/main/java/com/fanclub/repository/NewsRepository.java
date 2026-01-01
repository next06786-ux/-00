package com.fanclub.repository;

import com.fanclub.entity.News;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NewsRepository extends JpaRepository<News, Long> {
    List<News> findAllByOrderByPublishDateDesc();
    List<News> findByTitleContainingOrSummaryContaining(String title, String summary);
}
