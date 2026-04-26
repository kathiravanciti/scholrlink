package com.example.student.repository;
import com.example.student.model.FeeRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface FeeRecordRepository extends JpaRepository<FeeRecord, Long> {
}