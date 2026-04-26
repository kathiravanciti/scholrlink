import os

def write_file(path, content):
    dir_name = os.path.dirname(path)
    if dir_name:
        os.makedirs(dir_name, exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

# Root files
write_file('run.bat', """@echo off
set "JAVA_HOME=C:\\Program Files\\JetBrains\\PyCharm 2025.1.2\\jbr"
set "PATH=%JAVA_HOME%\\bin;%PATH%"
cd student-management-backend
start "Backend" cmd /k "..\\maven\\apache-maven-3.9.6\\bin\\mvn.cmd spring-boot:run"
cd ../student-management-frontend
start "Frontend" cmd /k "npm run dev"
""")

# Backend
base_be = 'student-management-backend/src/main/java/com/example/student'

write_file(f'{base_be}/model/Student.java', """package com.example.student.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String enrollmentNumber;
}""")

write_file(f'{base_be}/model/FacultyMember.java', """package com.example.student.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor
public class FacultyMember {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String department;
}""")

write_file(f'{base_be}/model/Clazz.java', """package com.example.student.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor
public class Clazz {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String className;
    private String section;
    private String roomNumber;
}""")

write_file(f'{base_be}/model/Attendance.java', """package com.example.student.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
@Entity @Data @NoArgsConstructor @AllArgsConstructor
public class Attendance {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne private Student student;
    private LocalDate date;
    private String status; // Present, Absent, Late
}""")

write_file(f'{base_be}/model/FeeRecord.java', """package com.example.student.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
@Entity @Data @NoArgsConstructor @AllArgsConstructor
public class FeeRecord {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne private Student student;
    private Double amount;
    private String monthName;
    private LocalDate paymentDate;
    private String paymentMode;
    private String receiptNumber;
    private String status;
}""")

write_file(f'{base_be}/model/WorkflowConfig.java', """package com.example.student.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor
public class WorkflowConfig {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String eventName;
    private String webhookUrl;
    private String description;
    private boolean isActive;
}""")

# Repositories
for model in ['Student', 'FacultyMember', 'Clazz', 'Attendance', 'FeeRecord', 'WorkflowConfig']:
    write_file(f'{base_be}/repository/{model}Repository.java', f"""package com.example.student.repository;
import com.example.student.model.{model};
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface {model}Repository extends JpaRepository<{model}, Long> {{
}}""")

# Controllers (Generic CRUD)
controllers = {
    'Student': 'students',
    'FacultyMember': 'facultymembers',
    'Clazz': 'classes',
    'Attendance': 'attendances',
    'FeeRecord': 'feerecords',
    'WorkflowConfig': 'workflowconfigs'
}

for model, path in controllers.items():
    write_file(f'{base_be}/controller/{model}Controller.java', f"""package com.example.student.controller;
import com.example.student.model.{model};
import com.example.student.repository.{model}Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/{path}")
public class {model}Controller {{
    @Autowired private {model}Repository repository;
    @GetMapping public List<{model}> getAll() {{ return repository.findAll(); }}
    @PostMapping public {model} create(@RequestBody {model} entity) {{ return repository.save(entity); }}
    @PutMapping("/{{id}}") public {model} update(@PathVariable Long id, @RequestBody {model} entity) {{ entity.setId(id); return repository.save(entity); }}
    @DeleteMapping("/{{id}}") public void delete(@PathVariable Long id) {{ repository.deleteById(id); }}
}}""")

# Special Dashboard Controller
write_file(f'{base_be}/controller/DashboardController.java', """package com.example.student.controller;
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
}""")

print("Backend restored successfully.")
