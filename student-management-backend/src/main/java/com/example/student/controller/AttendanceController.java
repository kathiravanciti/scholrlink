package com.example.student.controller;
import com.example.student.model.Attendance;
import com.example.student.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/attendances")
public class AttendanceController {
    @Autowired private AttendanceRepository repository;
    @GetMapping public List<Attendance> getAll() { return repository.findAll(); }
    @PostMapping public Attendance create(@RequestBody Attendance entity) { return repository.save(entity); }
    @PutMapping("/{id}") public Attendance update(@PathVariable Long id, @RequestBody Attendance entity) { entity.setId(id); return repository.save(entity); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repository.deleteById(id); }
}