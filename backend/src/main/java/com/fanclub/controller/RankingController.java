package com.fanclub.controller;

import com.fanclub.entity.User;
import com.fanclub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ranking")
@RequiredArgsConstructor
public class RankingController {
    private final UserRepository userRepository;
    
    @GetMapping
    public Map<String, Object> getRanking() {
        List<Map<String, Object>> leaderboard = userRepository.findAll(
            PageRequest.of(0, 10, Sort.by(Sort.Direction.DESC, "contribution"))
        ).stream().map(u -> Map.<String, Object>of(
            "id", u.getId(),
            "name", u.getUsername(),
            "score", u.getContribution()
        )).toList();
        
        return Map.of(
            "ranking", Map.of("currentRank", 3, "totalVotes", 1256789, "gapToNext", 45678, "progress", 73, "targetGap", 123456),
            "tasks", List.of(
                Map.of("id", 1, "name", "每日签到", "reward", 10, "completed", false),
                Map.of("id", 2, "name", "分享到微博", "reward", 20, "completed", false),
                Map.of("id", 3, "name", "观看MV", "reward", 15, "completed", false)
            ),
            "leaderboard", leaderboard
        );
    }
    
    @PostMapping("/task/{taskId}/complete")
    public Map<String, Object> completeTask(@PathVariable Long taskId, @AuthenticationPrincipal User user) {
        user.setContribution(user.getContribution() + 10);
        userRepository.save(user);
        return Map.of("success", true, "contribution", user.getContribution());
    }
}
