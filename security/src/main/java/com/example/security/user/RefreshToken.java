package com.example.security.user;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RefreshToken {

    @Id
    @GeneratedValue
    private Long id;

    private String token;
    private LocalDateTime issuedAt;
    private LocalDateTime expiresAt;

    private Boolean revoked;

    @OneToOne()
    @JsonBackReference
    private User user;
}
