package com.nsai.dto;

public record UserDTO(
        String firstName,
        String lastName,
        String email,
        String role
) {
}
