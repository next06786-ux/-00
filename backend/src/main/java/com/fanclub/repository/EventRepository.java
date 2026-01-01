package com.fanclub.repository;

import com.fanclub.entity.Event;
import com.fanclub.entity.Event.EventStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByStatus(EventStatus status);
}
