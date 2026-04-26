package com.example.student.controller;
import com.example.student.model.WorkflowConfig;
import com.example.student.repository.WorkflowConfigRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/workflowconfigs")
public class WorkflowConfigController {
    @Autowired private WorkflowConfigRepository repository;
    @GetMapping public List<WorkflowConfig> getAll() { return repository.findAll(); }
    @PostMapping public WorkflowConfig create(@RequestBody WorkflowConfig entity) { return repository.save(entity); }
    @PutMapping("/{id}") public WorkflowConfig update(@PathVariable Long id, @RequestBody WorkflowConfig entity) { entity.setId(id); return repository.save(entity); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repository.deleteById(id); }
}