package com.example.student.controller;
import com.example.student.model.Clazz;
import com.example.student.repository.ClazzRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/classes")
public class ClazzController {
    @Autowired private ClazzRepository repository;
    @GetMapping public List<Clazz> getAll() { return repository.findAll(); }
    @PostMapping public Clazz create(@RequestBody Clazz entity) { return repository.save(entity); }
    @PutMapping("/{id}") public Clazz update(@PathVariable Long id, @RequestBody Clazz entity) { entity.setId(id); return repository.save(entity); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repository.deleteById(id); }
}