package com.example.Backend.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Backend.Entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long>  {
    Optional<UserEntity> findByEmail(String email);

    boolean existsByEmail(String email);
}
