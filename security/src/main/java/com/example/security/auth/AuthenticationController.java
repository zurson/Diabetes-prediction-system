package com.example.security.auth;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @PostMapping("/register")
    public ResponseEntity<Void> register(
            @RequestBody RegisterRequest request
    ) {
        authenticationService.register(request);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/activate")
    public ResponseEntity<HttpStatus> activateAccount(
            @RequestParam("code") String code) {
        return ResponseEntity.status(authenticationService.activateAccount(code)).build();
    }

    @PostMapping("/login")
    public ResponseEntity<AuthenticationResponse> authenticate(
            @RequestBody AuthenticationRequest request
    ) {
        AuthenticationResponse response = authenticationService.authenticate(request);
        AuthCookies cookies = authenticationService.createAuthCookies(response);

        System.out.println(cookies);

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookies.refreshCookie().toString())
                .header(HttpHeaders.SET_COOKIE, cookies.accessCookie().toString())
                .body(response);
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthenticationResponse> refreshToken(
            @CookieValue(name= "refreshToken", required=false) String refreshToken
    ) {
        if (refreshToken == null || refreshToken.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        AuthenticationResponse response = authenticationService.refresh(refreshToken);
        AuthCookies cookies = authenticationService.createAuthCookies(response);

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookies.refreshCookie().toString())
                .header(HttpHeaders.SET_COOKIE, cookies.accessCookie().toString())
                .build();
    }
}
