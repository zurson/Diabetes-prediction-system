package com.example.security.user;

import com.example.security.config.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    @GetMapping("/data")
    public ResponseEntity<User> getUser(
            @RequestHeader("Authorization") String authorizationHeader) {
        String mail = jwtService.extractUsername(authorizationHeader.substring("Bearer ".length()));

        return ResponseEntity.ok(userRepository.findByEmail(mail).orElse(null));
    }
}
