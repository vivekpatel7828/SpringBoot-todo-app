package com.todo.backend.repository;

import com.todo.backend.entity.Task;
import com.todo.backend.enums.Priority;
import com.todo.backend.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByPriority(Priority priority);
    List<Task> findByStatus(Status status);
    List<Task> findByDeadline(LocalDate deadline);

    List<Task> findAllByOrderByPriority();
    List<Task> findAllByOrderByStatus();
    List<Task> findAllByOrderByDeadline();
}
