package com.example.student.controller;
import com.example.student.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/dashboard")
public class DashboardController {
    @Autowired private StudentRepository studentRepo;
    @Autowired private ClazzRepository classRepo;
    @Autowired private FacultyMemberRepository facultyRepo;
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", studentRepo.count());
        stats.put("activeClasses", classRepo.count());
        stats.put("facultyCount", facultyRepo.count());
        return stats;
    }
}