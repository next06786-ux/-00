package com.fanclub.controller;

import com.fanclub.entity.Event;
import com.fanclub.entity.Event.EventStatus;
import com.fanclub.entity.User;
import com.fanclub.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {
    private final EventRepository eventRepository;
    
    @GetMapping
    public Map<String, List<Event>> getAll() {
        return Map.of(
            "ongoing", eventRepository.findByStatus(EventStatus.ONGOING),
            "upcoming", eventRepository.findByStatus(EventStatus.UPCOMING),
            "past", eventRepository.findByStatus(EventStatus.PAST)
        );
    }
    
    @PostMapping("/{id}/join")
    public Event join(@PathVariable Long id, @AuthenticationPrincipal User user) {
        return eventRepository.findById(id).map(event -> {
            if (event.getParticipants().size() < event.getMaxParticipants()) {
                event.getParticipants().add(user);
                return eventRepository.save(event);
            }
            return event;
        }).orElse(null);
    }
}
