package com.fanclub.controller;

import com.fanclub.entity.Comment;
import com.fanclub.entity.Post;
import com.fanclub.entity.User;
import com.fanclub.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {
    private final PostRepository postRepository;
    
    @GetMapping
    public List<Post> getAll() {
        return postRepository.findAllByOrderByCreatedAtDesc();
    }
    
    @PostMapping
    public Post create(@RequestBody Map<String, String> request, @AuthenticationPrincipal User user) {
        Post post = new Post();
        post.setTitle(request.get("title"));
        post.setContent(request.get("content"));
        post.setAuthor(user);
        return postRepository.save(post);
    }
    
    @PostMapping("/{id}/like")
    public Post like(@PathVariable Long id) {
        return postRepository.findById(id).map(post -> {
            post.setLikes(post.getLikes() + 1);
            return postRepository.save(post);
        }).orElse(null);
    }
    
    @PostMapping("/{id}/comment")
    public Post comment(@PathVariable Long id, @RequestBody Map<String, String> request, @AuthenticationPrincipal User user) {
        return postRepository.findById(id).map(post -> {
            Comment comment = new Comment();
            comment.setContent(request.get("content"));
            comment.setAuthor(user);
            comment.setPost(post);
            post.getComments().add(comment);
            return postRepository.save(post);
        }).orElse(null);
    }
}
