package com.example.price.service;

import com.example.price.entity.User;

import java.util.Optional;

public interface UserService {
    User registerUser(String username, String password, String email);
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
