package com.example.student.repository;
import com.example.student.model.WorkflowConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface WorkflowConfigRepository extends JpaRepository<WorkflowConfig, Long> {
}