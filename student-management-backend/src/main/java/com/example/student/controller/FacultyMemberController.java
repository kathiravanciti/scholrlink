package com.example.student.controller;
import com.example.student.model.FacultyMember;
import com.example.student.repository.FacultyMemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/facultymembers")
public class FacultyMemberController {
    @Autowired private FacultyMemberRepository repository;
    @GetMapping public List<FacultyMember> getAll() { return repository.findAll(); }
    @PostMapping public FacultyMember create(@RequestBody FacultyMember entity) { return repository.save(entity); }
    @PutMapping("/{id}") public FacultyMember update(@PathVariable Long id, @RequestBody FacultyMember entity) { entity.setId(id); return repository.save(entity); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repository.deleteById(id); }
}