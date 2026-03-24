package com.nsai.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.micronaut.http.HttpRequest;
import jakarta.inject.Singleton;
import lombok.RequiredArgsConstructor;

import java.util.Base64;
import java.util.Collection;
import java.util.Map;

@Singleton
@RequiredArgsConstructor
public class JwtService {

    private final ObjectMapper objectMapper;

    public String extractEmail(HttpRequest<?> request) {
        return extractClaim(request, "sub");
    }

    public boolean isAdmin(HttpRequest<?> request) {
        return extractRole(request).toUpperCase().contains("ADMIN");
    }

    public String extractRole(HttpRequest<?> request) {
        return extractClaim(request, "roles");
    }

    private String extractClaim(HttpRequest<?> request, String claimName) {
        String token = request.getHeaders().get("Authorization");

        if (token == null || !token.startsWith("Bearer ")) {
            return null;
        }

        try {
            String jwt = token.substring(7);
            String[] parts = jwt.split("\\.");
            if (parts.length != 3) return null;

            String payloadJson = new String(Base64.getUrlDecoder().decode(parts[1]));
            Map<String, Object> payload = objectMapper.readValue(payloadJson, Map.class);

            Object claim = payload.get(claimName);

            if (claim instanceof String) {
                return (String) claim;
            } else if (claim instanceof Collection<?> col) {
                return col.isEmpty() ? null : col.iterator().next().toString();
            }

            return null;
        } catch (Exception e) {
            return null;
        }
    }
}

