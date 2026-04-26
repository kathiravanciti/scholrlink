package com.example.student.controller;
import com.example.student.model.Student;
import com.example.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/students")
public class StudentController {
    @Autowired private StudentRepository repository;
    @GetMapping public List<Student> getAll() { return repository.findAll(); }
    @PostMapping public Student create(@RequestBody Student entity) { return repository.save(entity); }
    @PutMapping("/{id}") public Student update(@PathVariable Long id, @RequestBody Student entity) { entity.setId(id); return repository.save(entity); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repository.deleteById(id); }
}