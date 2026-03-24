package com.example.security.auth;

import com.nimbusds.jose.jwk.JWKSet;
import com.nimbusds.jose.jwk.RSAKey;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/.well-known")
@RequiredArgsConstructor
public class OAuthController {

    private final RSAKey rsaKey;

    @Value("${ROUTE_AUTH:http://localhost:8082}")
    private String securityRoute;

    @GetMapping("/openid-configuration")
    public Map<String, Object> openidConfiguration() {
        return Map.of(
                "issuer", securityRoute,
                "jwks_uri", securityRoute + "/.well-known/jwks.json"
        );
    }

    @GetMapping("/jwks.json")
    public Map<String, Object> jwks() {
        return new JWKSet(rsaKey.toPublicJWK()).toJSONObject();
    }
}
