package com.example.Backend.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Backend.DTO.ProfileResponse;
import com.example.Backend.Entity.UserEntity;
import com.example.Backend.Repository.UserRepository;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<UserEntity> getUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/profile")
    public ProfileResponse profile(org.springframework.security.core.Authentication authentication) {

        String email =
                authentication.getName();

        UserEntity user =
            userRepository
                    .findByEmail(email)
                    .orElseThrow();

            return new ProfileResponse(
                    user.getUsername(),
                    user.getEmail(),
                    user.getRole()
            );

    }
}