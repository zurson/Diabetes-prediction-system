package com.example.security.config;

import com.nimbusds.jose.JOSEException;
import com.nimbusds.jose.jwk.RSAKey;
import io.jsonwebtoken.Jwts;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class JwtService {

    private final RSAKey rsaKey;

    @Value("${jwt.access.exp}")
    private Integer accessExp;

    @Value("${ROUTE_AUTH:http://localhost:8082}")
    private String securityRoute;


    public String generateToken(UserDetails userDetails) {
        return generateToken(new HashMap<>(), userDetails);
    }

    public String generateToken(Map<String, Object> extraClaims, UserDetails userDetails) {
        try {
            return Jwts.builder()
                    .claims(extraClaims)
                    .subject(userDetails.getUsername())
                    .claim("roles", userDetails.getAuthorities()
                            .stream().map(GrantedAuthority::getAuthority)
                            .map(role -> role.replace("ROLE_", "")).toList())
                    .issuedAt(new Date(System.currentTimeMillis()))
                    .issuer(securityRoute)
                    .expiration(new Date(System.currentTimeMillis() + Duration.ofMinutes(accessExp).toMillis()))
                    .signWith(rsaKey.toPrivateKey())
                    .compact();
        } catch (JOSEException e) {
            throw new RuntimeException(e);
        }
    }

    public String extractUsername(String token) {
        try {
            return Jwts.parser().verifyWith(rsaKey.toPublicKey()).build().parseSignedClaims(token).getPayload().getSubject();
        } catch (JOSEException e) {
            throw new RuntimeException(e);
        }
    }
}
