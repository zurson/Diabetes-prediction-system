package com.example.security.user;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Page<User> findAllByIsEnabledTrue(Pageable pageable);

    Page<User> findByIsEnabledTrueAndEmailContainingIgnoreCaseOrIsEnabledTrueAndFirstNameContainingIgnoreCaseOrIsEnabledTrueAndLastNameContainingIgnoreCase(
            String email,
            String firstName,
            String lastName,
            Pageable pageable
    );

}
