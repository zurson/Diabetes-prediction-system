package com.example.security.auth;

import com.example.security.config.JwtService;
import com.example.security.user.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final ActivationCodeRepository activationCodeRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final RefreshTokenRepository refreshTokenRepository;

    @Value("${jwt.refresh.exp}")
    private Integer refreshExp;

    @Value("${jwt.access.exp}")
    private Integer accessExp;

    @Value("${ROUTE_GATEWAY:http://localhost:3333}")
    private String gatewayRoute;

    public void register(RegisterRequest request) {
        var user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .isEnabled(false)
                .build();
        userRepository.save(user);

        var code = ActivationCode.builder()
                .code(UUID.randomUUID().toString())
                .expirationDate(LocalDateTime.now().plusHours(24))
                .user(user)
                .build();
        activationCodeRepository.save(code);

        sendActivationEmail(user.getEmail(), code.getCode());
    }

    @Transactional
    public HttpStatus activateAccount(String code) {
        ActivationCode activationCode = activationCodeRepository.findByCode(code).orElseThrow();
        if (activationCode.getExpirationDate().isBefore(LocalDateTime.now()))
            return HttpStatus.GONE;

        User user = activationCode.getUser();
        user.setIsEnabled(true);
        userRepository.save(user);

        activationCodeRepository.delete(activationCode);

        return HttpStatus.OK;
    }

    @Transactional
    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        ); // will throw an exception if anything is wrong

        User user = userRepository.findByEmail(request.getEmail()).orElseThrow();

        RefreshToken refreshToken = generateRefreshToken(user);
        user.setRefreshToken(refreshToken); // orphanRemoval is triggered, and the old token is removed (if it was even present)
        userRepository.save(user);

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .accessToken(jwtToken)
                .refreshToken(refreshToken.getToken())
                .build();
    }

    public AuthenticationResponse refresh(String refreshToken) {
        RefreshToken currentRefreshToken = refreshTokenRepository.findByToken(refreshToken).orElseThrow();

        if (currentRefreshToken.getExpiresAt().isBefore(LocalDateTime.now()) || currentRefreshToken.getRevoked())
            throw new BadCredentialsException("Invalid refresh token");

        User user = currentRefreshToken.getUser();

        currentRefreshToken.setExpiresAt(LocalDateTime.now().plusDays(refreshExp));
        refreshTokenRepository.save(currentRefreshToken);

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .accessToken(jwtToken)
                .refreshToken(currentRefreshToken.getToken())
                .build();
    }

    public void logout(String accessToken) {
        String email = jwtService.extractUsername(accessToken);

        User user = userRepository.findByEmail(email).orElseThrow();
        user.setRefreshToken(null);
        userRepository.save(user);
    }

    public AuthCookies createAuthCookies(AuthenticationResponse response) {
        ResponseCookie refreshCookie = ResponseCookie
                .from("refreshToken", response.getRefreshToken())
                .httpOnly(true)
                .secure(true)
                .path("/auth/refresh") // only send to this address
                .maxAge(Duration.ofDays(refreshExp))
                .sameSite("None")
                .build();

        ResponseCookie accessCookie = ResponseCookie
                .from("accessToken", response.getAccessToken())
                .httpOnly(true)
                .secure(true)
                .path("/me") // never send this cookie automatically - the access jwt is already in every request's Authorization header
                .maxAge(Duration.ofMinutes(accessExp))
                .sameSite("None")
                .build();

        return new AuthCookies(refreshCookie, accessCookie);
    }

    private RefreshToken generateRefreshToken(User user) {
       return RefreshToken.builder()
                .token(UUID.randomUUID().toString())
                .user(user)
                .issuedAt(LocalDateTime.now())
                .expiresAt(LocalDateTime.now().plusDays(refreshExp))
                .revoked(false)
                .build();
    }

    private void sendActivationEmail(String email, String activationCode) {
        String activationLink = "http://localhost:4173/activate?code=" + activationCode;
        String body = "Thank you for registering!\n\n"
                + "Please activate your account by clicking the link below:\n"
                + activationLink;
        emailService.sendEmail(email, body, "Activate your account");
    }
}
