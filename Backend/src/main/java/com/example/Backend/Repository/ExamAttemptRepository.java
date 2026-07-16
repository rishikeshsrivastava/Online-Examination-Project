package com.example.Backend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Backend.Entity.ExamAttempt;

public interface  ExamAttemptRepository extends JpaRepository<ExamAttempt, Long> {

}
