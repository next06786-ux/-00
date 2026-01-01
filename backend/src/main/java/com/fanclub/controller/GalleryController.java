package com.fanclub.controller;

import com.fanclub.entity.Gallery;
import com.fanclub.repository.GalleryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/gallery")
@RequiredArgsConstructor
public class GalleryController {
    private final GalleryRepository galleryRepository;
    
    @GetMapping
    public List<Gallery> getAll() {
        return galleryRepository.findAll();
    }
    
    @GetMapping("/category/{category}")
    public List<Gallery> getByCategory(@PathVariable String category) {
        return galleryRepository.findByCategory(category);
    }
}
