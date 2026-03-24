package com.example.security.api;

public record UserDTO(
        String firstName,
        String lastName,
        String email,
        String role
) {
}
