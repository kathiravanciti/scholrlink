package com.example.student.controller;
import com.example.student.model.FeeRecord;
import com.example.student.repository.FeeRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/feerecords")
public class FeeRecordController {
    @Autowired private FeeRecordRepository repository;
    @GetMapping public List<FeeRecord> getAll() { return repository.findAll(); }
    @PostMapping public FeeRecord create(@RequestBody FeeRecord entity) { return repository.save(entity); }
    @PutMapping("/{id}") public FeeRecord update(@PathVariable Long id, @RequestBody FeeRecord entity) { entity.setId(id); return repository.save(entity); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { repository.deleteById(id); }
}