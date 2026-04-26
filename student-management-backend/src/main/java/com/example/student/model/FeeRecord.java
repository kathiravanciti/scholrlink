package com.example.student.model;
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
}